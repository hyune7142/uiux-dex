"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

const TEXT = {
  ko: {
    menu: ["홈", "상품", "문의"],
    tag: "헤더",
    logo: "로고",
    nav: "예시 사이트 메뉴",
    login: "로그인",
    page: (m: string) => `${m} 페이지`,
    hint: "메뉴를 눌러 페이지를 바꿔도 헤더는 그대로예요.",
  },
  en: {
    menu: ["Home", "Products", "Contact"],
    tag: "Header",
    logo: "Logo",
    nav: "Example site menu",
    login: "Log in",
    page: (m: string) => `${m} page`,
    hint: "Switch pages with the menu — the header stays put.",
  },
};

export default function Header({ locale = "ko" }: { locale?: Locale }) {
  const t = TEXT[locale];
  const [currentIdx, setCurrent] = useState(0);
  const current = t.menu[currentIdx];

  return (
    <div className="mx-auto max-w-xl overflow-hidden rounded-xl border border-line bg-surface">
      {/* 문서의 <article> 안이라 이 <header>는 사이트 랜드마크가 되지 않는다 — 실제 사이트에선 <main> 밖에 둔다 */}
      <header className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-3 outline-2 -outline-offset-4 outline-accent outline-dashed">
        <span className="absolute top-1 right-2 rounded-b-md bg-accent px-2 text-xs font-bold text-accent-ink">{t.tag}</span>
        <span className="font-bold">{t.logo}</span>
        <nav aria-label={t.nav}>
          <ul className="flex gap-1">
            {t.menu.map((m, i) => (
              <li key={m}>
                <a
                  href={`#${m}`}
                  aria-current={current === m ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrent(i);
                  }}
                  className="flex h-9 items-center rounded-lg px-3 text-sm font-semibold text-ink-muted hover:bg-plate aria-[current=page]:text-accent"
                >
                  {m}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold">{t.login}</span>
      </header>
      <div className="px-4 pt-3 pb-5">
        <p className="text-lg font-bold">{t.page(current)}</p>
        <p className="mt-1 text-sm text-ink-muted">{t.hint}</p>
      </div>
    </div>
  );
}
