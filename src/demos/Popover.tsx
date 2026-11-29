"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: {
    list: "상품 목록",
    settings: "보기 설정",
    photo: "사진 보기",
    price: "가격 보기",
    photoOn: "사진",
    photoOff: "사진 없이",
    priceOn: "가격 표시",
    priceOff: "가격 숨김",
    hint: "바깥을 누르거나 Esc로 닫혀요",
  },
  en: {
    list: "Products",
    settings: "View settings",
    photo: "Show photos",
    price: "Show prices",
    photoOn: "Photos",
    photoOff: "No photos",
    priceOn: "Prices shown",
    priceOff: "Prices hidden",
    hint: "Click outside or press Esc to close",
  },
};

/** HTML popover 속성: 바깥 누르기·Esc 닫기, 펼침 상태 알림을 브라우저가 한다. 위치만 버튼 아래로 맞춘다. */
export default function Popover({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId().replace(/:/g, "");
  const button = useRef<HTMLButtonElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState({ photo: true, price: false });

  useEffect(() => {
    const el = pop.current;
    if (!el) return;
    // shortcut: 위치를 스크립트로 맞춘다, CSS 앵커 위치 지정이 모든 지원 브라우저에 오면 그걸로 바꾼다
    const place = () => {
      if (!button.current) return;
      const r = button.current.getBoundingClientRect();
      el.style.inset = `${r.bottom + 8}px auto auto ${Math.min(r.left, innerWidth - 236)}px`;
    };
    const onToggle = (e: Event) => (e as ToggleEvent).newState === "open" && place();
    // 스크롤해도 버튼에 붙어 있게 위치를 다시 맞춘다
    const onScroll = () => el.matches(":popover-open") && place();
    el.addEventListener("beforetoggle", onToggle);
    addEventListener("scroll", onScroll, true);
    return () => {
      el.removeEventListener("beforetoggle", onToggle);
      removeEventListener("scroll", onScroll, true);
    };
  }, []);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">{x.list}</span>
        <button
          ref={button}
          type="button"
          popoverTarget={`pop-${id}`}
          className="h-10 rounded-xl border border-line bg-surface px-4 text-sm font-semibold hover:border-ink-muted"
        >
          {x.settings}
        </button>
      </div>
      <div
        ref={pop}
        id={`pop-${id}`}
        popover="auto"
        role="dialog"
        aria-label={x.settings}
        className="m-0 w-56 rounded-xl border border-line bg-surface p-3 text-ink shadow-xl"
      >
        {(
          [
            ["photo", x.photo],
            ["price", x.price],
          ] as const
        ).map(([k, label]) => (
          <label key={k} className="flex items-center gap-2 py-1.5 text-sm font-semibold">
            <input
              type="checkbox"
              checked={show[k]}
              onChange={(e) => setShow({ ...show, [k]: e.target.checked })}
              className="size-4 accent-[var(--accent)]"
            />
            {label}
          </label>
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-muted">
        {show.photo ? x.photoOn : x.photoOff} · {show.price ? x.priceOn : x.priceOff} — {x.hint}
      </p>
    </div>
  );
}
