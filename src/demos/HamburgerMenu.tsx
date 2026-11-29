"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";

const TEXT = {
  ko: { menu: ["홈", "상품", "고객센터"], logo: "로고", button: "메뉴", nav: "예시 사이트 메뉴", page: " 페이지" },
  en: { menu: ["Home", "Products", "Support"], logo: "Logo", button: "Menu", nav: "Sample site menu", page: " page" },
};

/** APG 디스클로저 내비게이션: 버튼의 aria-expanded로 펼침 상태, 메뉴는 <nav> 안 링크 목록. */
export default function HamburgerMenu({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const MENU = x.menu;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(MENU[0]);

  return (
    <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="font-bold">{x.logo}</span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-menu`}
          onClick={() => setOpen(!open)}
          className="inline-flex h-10 items-center gap-2 rounded-lg px-3 text-sm font-semibold hover:bg-plate"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16">
            {open ? (
              <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
          {x.button}
        </button>
      </div>
      <nav id={`${id}-menu`} aria-label={x.nav} hidden={!open} className="border-b border-line">
        <ul>
          {MENU.map((m) => (
            <li key={m}>
              <a
                href={`#${m}`}
                aria-current={current === m ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrent(m);
                  setOpen(false);
                }}
                className="flex h-11 items-center px-4 text-sm font-semibold hover:bg-plate aria-[current=page]:text-accent"
              >
                {m}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="px-4 py-5 text-lg font-bold">{current}{x.page}</p>
    </div>
  );
}
