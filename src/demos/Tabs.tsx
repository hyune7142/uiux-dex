"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: {
    tabs: [
      { key: "desc", label: "설명", body: "흰색 머그컵, 350ml. 전자레인지에 써도 돼요." },
      { key: "review", label: "리뷰", body: "★ 4.8 — “손잡이가 편해요”, “색이 사진과 같아요”" },
      { key: "qna", label: "문의", body: "Q. 식기세척기에 넣어도 되나요? A. 네, 괜찮아요." },
    ],
    list: "상품 정보",
  },
  en: {
    tabs: [
      { key: "desc", label: "Details", body: "White mug, 350ml. Microwave safe." },
      { key: "review", label: "Reviews", body: "★ 4.8 — “Comfortable handle”, “Color matches the photo”" },
      { key: "qna", label: "Q&A", body: "Q. Is it dishwasher safe? A. Yes, it is." },
    ],
    list: "Product info",
  },
};

/** WAI-ARIA APG 탭(자동 활성화): 로빙 tabindex, ←/→·Home/End, 선택된 탭만 aria-selected. */
export default function Tabs({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const TABS = x.tabs;
  const id = useId();
  const [sel, setSel] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const n = TABS.length;
    const next = { ArrowRight: (sel + 1) % n, ArrowLeft: (sel - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSel(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div role="tablist" aria-label={x.list} onKeyDown={onKey} className="flex border-b border-line">
        {TABS.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${t.key}`}
            aria-selected={sel === i}
            aria-controls={`${id}-panel-${t.key}`}
            tabIndex={sel === i ? 0 : -1}
            onClick={() => setSel(i)}
            className="-mb-px h-11 flex-1 border-b-2 border-transparent text-sm font-semibold text-ink-muted aria-selected:border-accent aria-selected:text-accent"
          >
            {t.label}
          </button>
        ))}
      </div>
      {TABS.map((t, i) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${id}-panel-${t.key}`}
          aria-labelledby={`${id}-tab-${t.key}`}
          hidden={sel !== i}
          tabIndex={0}
          className="min-h-20 pt-4 text-sm"
        >
          {t.body}
        </div>
      ))}
    </div>
  );
}
