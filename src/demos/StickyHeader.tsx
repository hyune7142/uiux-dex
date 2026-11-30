"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: {
    toggle: "헤더 고정(position: sticky)",
    cap: "스크롤해 보는 예시 페이지",
    logo: "로고 ",
    nav: "메뉴 · 검색",
    post: "글 ",
    scroll: "상자 안을 스크롤해 보세요. ",
    stuck: "헤더가 위에 붙어 따라와요",
    gone: "헤더가 함께 올라가 사라져요",
  },
  en: {
    toggle: "Fix the header (position: sticky)",
    cap: "Example page to scroll",
    logo: "Logo ",
    nav: "Menu · Search",
    post: "Post ",
    scroll: "Scroll inside the box. ",
    stuck: "The header sticks to the top and follows along",
    gone: "The header scrolls up and disappears",
  },
};

export default function StickyHeader({ locale = "ko" }: { locale?: Locale }) {
  const tx = TEXT[locale];
  const id = useId();
  const [sticky, setSticky] = useState(true);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label className="flex items-center gap-3 text-sm font-semibold">
        <input type="checkbox" checked={sticky} onChange={(e) => setSticky(e.target.checked)} className="size-5 accent-[var(--accent)]" />
        {tx.toggle}
      </label>
      <div
        tabIndex={0}
        role="region"
        aria-labelledby={`${id}-cap`}
        className="mt-3 h-56 overflow-y-auto rounded-lg border border-line bg-canvas"
        style={{ scrollPaddingTop: sticky ? 44 : 0 }}
      >
        <p id={`${id}-cap`} className="sr-only">
          {tx.cap}
        </p>
        <div
          className={`${sticky ? "sticky top-0" : ""} z-10 flex h-11 items-center justify-between border-b border-line bg-surface px-3 text-sm font-bold`}
        >
          {tx.logo}<span className="text-ink-muted">{tx.nav}</span>
        </div>
        <div className="space-y-2 p-3">
          {Array.from({ length: 14 }, (_, i) => (
            <p key={i} className="rounded bg-plate px-3 py-2 text-sm">
              {tx.post}
              {i + 1}
            </p>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-ink-muted">
        {tx.scroll}
        {sticky ? tx.stuck : tx.gone}
      </p>
    </div>
  );
}
