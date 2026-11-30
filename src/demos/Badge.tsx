"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, secondaryBtn } from "./ui";

const TEXT = {
  ko: {
    shop: "내 가게",
    bell: (n: number) => (n ? `알림 ${n}개` : "알림"),
    add: "새 알림 오기",
    add100: "100개 더",
    clear: "모두 읽음",
    orders: "주문",
    rows: [
      ["머그컵 2개", "배송 중"],
      ["텀블러 1개", "결제 완료"],
    ],
  },
  en: {
    shop: "My shop",
    bell: (n: number) => (n ? `Notifications, ${n} unread` : "Notifications"),
    add: "New notification",
    add100: "100 more",
    clear: "Mark all as read",
    orders: "Orders",
    rows: [
      ["2 mugs", "Shipping"],
      ["1 tumbler", "Paid"],
    ],
  },
};

/** 숫자 배지: 버튼 이름에 수를 넣고(aria-label) 배지 글자는 aria-hidden. 0이면 숨기고 100 이상은 99+. */
export default function Badge({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const [count, setCount] = useState(3);
  const shown = count > 99 ? "99+" : String(count);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between rounded-xl bg-plate px-3 py-2">
        <span className="font-bold">{x.shop}</span>
        <button
          type="button"
          aria-label={x.bell(count)}
          className="relative grid size-11 place-items-center rounded-xl border border-line bg-surface hover:border-ink-muted"
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11V7a4 4 0 018 0v4l1 1.5H3L4 11zM6.5 14h3" />
          </svg>
          {count > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-accent-ink tabular-nums"
            >
              {shown}
            </span>
          )}
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={() => setCount((c) => c + 1)} className={secondaryBtn}>
          {x.add}
        </button>
        <button type="button" onClick={() => setCount((c) => c + 100)} className={secondaryBtn}>
          {x.add100}
        </button>
        <button type="button" onClick={() => setCount(0)} className={secondaryBtn}>
          {x.clear}
        </button>
      </div>
      <ul aria-label={x.orders} className="mt-4 divide-y divide-line text-sm">
        {x.rows.map(([name, state]) => (
          <li key={name} className="flex items-center justify-between py-2">
            {name}
            {/* 상태 배지: 누를 수 없는 표시 */}
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-bold text-ink">{state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
