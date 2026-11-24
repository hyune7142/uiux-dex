"use client";

import { useState } from "react";
import { panel, secondaryBtn } from "./ui";

/** 숫자 배지: 버튼 이름에 수를 넣고(aria-label) 배지 글자는 aria-hidden. 0이면 숨기고 100 이상은 99+. */
export default function Badge() {
  const [count, setCount] = useState(3);
  const shown = count > 99 ? "99+" : String(count);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between rounded-xl bg-plate px-3 py-2">
        <span className="font-bold">내 가게</span>
        <button
          type="button"
          aria-label={count ? `알림 ${count}개` : "알림"}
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
          새 알림 오기
        </button>
        <button type="button" onClick={() => setCount((c) => c + 100)} className={secondaryBtn}>
          100개 더
        </button>
        <button type="button" onClick={() => setCount(0)} className={secondaryBtn}>
          모두 읽음
        </button>
      </div>
      <ul aria-label="주문" className="mt-4 divide-y divide-line text-sm">
        {[
          ["머그컵 2개", "배송 중"],
          ["텀블러 1개", "결제 완료"],
        ].map(([name, state]) => (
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
