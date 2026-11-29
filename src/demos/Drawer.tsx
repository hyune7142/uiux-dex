"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, secondaryBtn } from "./ui";

const TEXT = {
  ko: { menu: ["홈", "주문 내역", "설정"], open: "메뉴", close: "닫기", nav: "주요 메뉴" },
  en: { menu: ["Home", "Order history", "Settings"], open: "Menu", close: "Close", nav: "Main menu" },
};

export default function Drawer({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const MENU = x.menu;
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(MENU[0]);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          className={`${secondaryBtn} inline-flex items-center gap-2`}
        >
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
            <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {x.open}
        </button>
        <span className="font-semibold">{current}</span>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-t`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-0 h-full max-h-none w-[min(300px,85vw)] bg-surface p-4 text-ink transition-[translate] duration-300 ease-out backdrop:bg-black/45 starting:-translate-x-full motion-reduce:transition-none"
      >
        <div className="flex items-center justify-between">
          <p id={`${id}-t`} className="text-lg font-bold">
            {x.open}
          </p>
          <form method="dialog">
            <button className={secondaryBtn}>{x.close}</button>
          </form>
        </div>
        <nav aria-label={x.nav} className="mt-4">
          <ul>
            {MENU.map((m) => (
              <li key={m}>
                <a
                  href={`#${m}`}
                  aria-current={current === m ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrent(m);
                    dialog.current?.close();
                  }}
                  className="flex h-12 items-center rounded-xl px-3 font-semibold hover:bg-plate aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent"
                >
                  {m}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </div>
  );
}
