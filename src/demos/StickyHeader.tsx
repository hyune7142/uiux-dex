"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

export default function StickyHeader() {
  const id = useId();
  const [sticky, setSticky] = useState(true);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label className="flex items-center gap-3 text-sm font-semibold">
        <input type="checkbox" checked={sticky} onChange={(e) => setSticky(e.target.checked)} className="size-5 accent-[var(--accent)]" />
        헤더 고정(position: sticky)
      </label>
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={`${id}-cap`}
        className="mt-3 h-56 overflow-y-auto rounded-lg border border-line bg-canvas"
        style={{ scrollPaddingTop: sticky ? 44 : 0 }}
      >
        <p id={`${id}-cap`} className="sr-only">
          스크롤해 보는 예시 페이지
        </p>
        <div
          className={`${sticky ? "sticky top-0" : ""} z-10 flex h-11 items-center justify-between border-b border-line bg-surface px-3 text-sm font-bold`}
        >
          로고 <span className="text-ink-muted">메뉴 · 검색</span>
        </div>
        <div className="space-y-2 p-3">
          {Array.from({ length: 14 }, (_, i) => (
            <p key={i} className="rounded bg-plate px-3 py-2 text-sm">
              글 {i + 1}
            </p>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-ink-muted">상자 안을 스크롤해 보세요. {sticky ? "헤더가 위에 붙어 따라와요" : "헤더가 함께 올라가 사라져요"}</p>
    </div>
  );
}
