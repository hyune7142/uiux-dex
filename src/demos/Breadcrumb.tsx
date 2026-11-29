"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

// 사이트 구조(위 → 아래). 마지막이 처음 들어온 페이지
const TEXT = {
  ko: {
    tree: {
      홈: ["가전", "가구"],
      가전: ["주방가전", "생활가전"],
      가구: ["의자", "책상"],
      주방가전: ["전기포트", "토스터"],
      생활가전: ["청소기"],
    } as Record<string, string[]>,
    start: ["홈", "가전", "주방가전", "전기포트"],
    nav: "이동 경로",
    children: (here: string) => `${here}의 하위 분류`,
    leaf: "상품 페이지예요. 경로의 위 단계를 눌러 올라가 보세요.",
  },
  en: {
    tree: {
      Home: ["Appliances", "Furniture"],
      Appliances: ["Kitchen", "Household"],
      Furniture: ["Chairs", "Desks"],
      Kitchen: ["Electric kettles", "Toasters"],
      Household: ["Vacuums"],
    } as Record<string, string[]>,
    start: ["Home", "Appliances", "Kitchen", "Electric kettles"],
    nav: "Breadcrumb",
    children: (here: string) => `Subcategories of ${here}`,
    leaf: "This is a product page. Click a higher step in the path to go back up.",
  },
};

/** APG 브레드크럼: nav(이름) > ol > 링크, 지금 페이지는 aria-current="page". 구분 기호는 그림이라 읽히지 않는다.
 *  (실제 사이트에서는 각 단계가 <a href>. 조작 UI 안에서는 페이지를 바꾸지 않으려고 버튼으로 흉내 낸다.) */
export default function Breadcrumb({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const TREE = x.tree;
  const [path, setPath] = useState(x.start);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const here = path.at(-1)!;

  useEffect(() => {
    if (moved.current) heading.current?.focus(); // 이동한 뒤 새 페이지 제목으로 초점
  }, [here]);

  const go = (next: string[]) => {
    moved.current = true;
    setPath(next);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <nav aria-label={x.nav}>
        <ol className="flex flex-wrap items-center gap-y-1 text-sm">
          {path.map((p, i) => {
            const last = i === path.length - 1;
            return (
              <li key={p} className="flex items-center">
                {i > 0 && (
                  <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" className="mx-1 text-ink-muted" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M6 3.5L10.5 8 6 12.5" />
                  </svg>
                )}
                {last ? (
                  <span aria-current="page" className="font-bold">
                    {p}
                  </span>
                ) : (
                  <button type="button" onClick={() => go(path.slice(0, i + 1))} className="rounded font-semibold text-accent underline underline-offset-2">
                    {p}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <h4 ref={heading} tabIndex={-1} className="mt-4 text-lg font-bold outline-none">
        {here}
      </h4>
      {TREE[here] ? (
        <ul aria-label={x.children(here)} className="mt-2 flex flex-wrap gap-2">
          {TREE[here].map((c) => (
            <li key={c}>
              <button type="button" onClick={() => go([...path, c])} className="h-9 rounded-xl border border-line bg-surface px-3 text-sm font-semibold hover:border-ink-muted">
                {c}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-ink-muted">{x.leaf}</p>
      )}
    </div>
  );
}
