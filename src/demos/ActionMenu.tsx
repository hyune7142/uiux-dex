"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: { items: ["이름 바꾸기", "복제", "삭제"], file: "회의록.txt", done: (item: string) => `'${item}'을(를) 실행했어요`, more: "더보기", fileMore: "회의록 더보기" },
  en: { items: ["Rename", "Duplicate", "Delete"], file: "meeting-notes.txt", done: (item: string) => `Ran '${item}'`, more: "More", fileMore: "More options for meeting notes" },
};

/**
 * WAI-ARIA APG 메뉴 버튼: 열면 첫 항목에 초점, ↑/↓·Home/End 이동, Enter 실행, Esc 닫고 버튼으로 초점, Tab은 닫고 넘어감.
 * 메뉴 버튼과 케밥 메뉴가 함께 쓴다(버튼 모양만 다르다).
 */
function ActionMenu({
  trigger,
  label,
  triggerClass,
  locale = "ko",
}: {
  trigger: ReactNode;
  label: string;
  triggerClass: string;
  locale?: Locale;
}) {
  const x = TEXT[locale];
  const ITEMS = x.items;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState("");
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);

  // 바깥을 누르면 닫는다
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const openAt = (i: number) => {
    setOpen(true);
    requestAnimationFrame(() => items.current[i]?.focus());
  };
  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  const run = (item: string) => {
    setDone(x.done(item));
    close();
  };
  const onMenuKey = (e: KeyboardEvent) => {
    const i = items.current.findIndex((el) => el === document.activeElement);
    const n = ITEMS.length;
    const to = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      items.current[to]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation(); // 상세 창까지 닫히지 않게
      close();
    } else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">{x.file}</span>
        <div ref={wrap} className="relative">
          <button
            ref={button}
            type="button"
            aria-label={label}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={`${id}-menu`}
            onClick={() => (open ? setOpen(false) : openAt(0))}
            onKeyDown={(e) => {
              if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
              e.preventDefault();
              openAt(e.key === "ArrowDown" ? 0 : ITEMS.length - 1);
            }}
            className={triggerClass}
          >
            {trigger}
          </button>
          <ul
            id={`${id}-menu`}
            role="menu"
            aria-label={label}
            hidden={!open}
            onKeyDown={onMenuKey}
            className="absolute top-full right-0 z-10 mt-1 w-40 rounded-xl border border-line bg-surface p-1 shadow-xl"
          >
            {ITEMS.map((item, i) => (
              <li key={item} role="none">
                <button
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  onClick={() => run(item)}
                  className="h-10 w-full rounded-lg px-3 text-left text-sm font-semibold hover:bg-plate focus:bg-plate focus:outline-none"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
        {done}
      </p>
    </div>
  );
}

export const MenuButton = ({ locale = "ko" }: { locale?: Locale }) => (
  <ActionMenu
    locale={locale}
    label={TEXT[locale].more}
    trigger={
      <>
        {TEXT[locale].more}
        <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
          <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      </>
    }
    triggerClass="inline-flex h-10 items-center gap-2 rounded-xl border border-line bg-surface px-4 text-sm font-semibold hover:border-ink-muted"
  />
);

export const KebabMenu = ({ locale = "ko" }: { locale?: Locale }) => (
  <ActionMenu
    locale={locale}
    label={TEXT[locale].fileMore}
    trigger={
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16">
        <circle cx="8" cy="3" r="1.5" fill="currentColor" />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" />
        <circle cx="8" cy="13" r="1.5" fill="currentColor" />
      </svg>
    }
    triggerClass="grid size-10 place-items-center rounded-full hover:bg-plate"
  />
);

export const MeatballMenu = ({ locale = "ko" }: { locale?: Locale }) => (
  <ActionMenu
    locale={locale}
    label={TEXT[locale].fileMore}
    trigger={
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16">
        <circle cx="3" cy="8" r="1.5" fill="currentColor" />
        <circle cx="8" cy="8" r="1.5" fill="currentColor" />
        <circle cx="13" cy="8" r="1.5" fill="currentColor" />
      </svg>
    }
    triggerClass="grid size-10 place-items-center rounded-full hover:bg-plate"
  />
);
