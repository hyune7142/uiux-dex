"use client";

import { useId, useState } from "react";

const MENU = ["홈", "상품", "고객센터"];

/** APG 디스클로저 내비게이션: 버튼의 aria-expanded로 펼침 상태, 메뉴는 <nav> 안 링크 목록. */
export default function HamburgerMenu() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("홈");

  return (
    <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="font-bold">로고</span>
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
          메뉴
        </button>
      </div>
      <nav id={`${id}-menu`} aria-label="예시 사이트 메뉴" hidden={!open} className="border-b border-line">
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
      <p className="px-4 py-5 text-lg font-bold">{current} 페이지</p>
    </div>
  );
}
