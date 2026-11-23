"use client";

import { useEffect, useId, useRef, useState } from "react";
import { panel } from "./ui";

/** HTML popover 속성: 바깥 누르기·Esc 닫기, 펼침 상태 알림을 브라우저가 한다. 위치만 버튼 아래로 맞춘다. */
export default function Popover() {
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
        <span className="font-semibold">상품 목록</span>
        <button
          ref={button}
          type="button"
          popoverTarget={`pop-${id}`}
          className="h-10 rounded-xl border border-line bg-surface px-4 text-sm font-semibold hover:border-ink-muted"
        >
          보기 설정
        </button>
      </div>
      <div
        ref={pop}
        id={`pop-${id}`}
        popover="auto"
        role="dialog"
        aria-label="보기 설정"
        className="m-0 w-56 rounded-xl border border-line bg-surface p-3 text-ink shadow-xl"
      >
        {(
          [
            ["photo", "사진 보기"],
            ["price", "가격 보기"],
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
        {show.photo ? "사진" : "사진 없이"} · {show.price ? "가격 표시" : "가격 숨김"} — 바깥을 누르거나 Esc로 닫혀요
      </p>
    </div>
  );
}
