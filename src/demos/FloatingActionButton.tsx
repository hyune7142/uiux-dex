"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: { note: "메모", list: "메모 목록 (스크롤)", add: "새 메모", hint: "목록을 내려 보세요 — 버튼이 아이콘만 남게 줄어들어요. 눌러서 메모를 추가해 보세요." },
  en: { note: "Note", list: "Note list (scrollable)", add: "New note", hint: "Scroll the list down — the button shrinks to just its icon. Tap it to add a note." },
};

/** 목록 위에 떠 있는 확장 플로팅 버튼: 아래로 내리면 아이콘만, 올리면 다시 펼친다. 누르면 새 메모가 생긴다. */
export default function FloatingActionButton({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const [notes, setNotes] = useState(() => Array.from({ length: 8 }, (_, i) => `${x.note} ${8 - i}`));
  const [extended, setExtended] = useState(true);
  const last = useRef(0);
  const reduced = useReducedMotion();

  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const y = e.currentTarget.scrollTop;
    if (Math.abs(y - last.current) < 4) return;
    setExtended(y < last.current || y < 8);
    last.current = y;
  };

  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <div className="relative overflow-hidden rounded-xl border border-line">
        <div
          tabIndex={0}
          role="region"
          aria-label={x.list}
          onScroll={onScroll}
          className="h-64 overflow-y-auto bg-canvas"
        >
          <ul className="divide-y divide-line pb-20">
            {notes.map((n) => (
              <li key={n} className="px-4 py-3 text-sm">
                {n}
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          aria-label={x.add}
          onClick={() => setNotes((ns) => [`${x.note} ${ns.length + 1}`, ...ns])}
          className={`absolute right-3 bottom-3 flex h-14 items-center gap-2 overflow-hidden rounded-2xl bg-accent text-accent-ink shadow-lg ${
            reduced ? "" : "transition-[width] duration-200"
          } ${extended ? "w-32 px-4" : "w-14 justify-center"}`}
        >
          <span aria-hidden="true" className="text-2xl leading-none">
            +
          </span>
          {extended && (
            <span aria-hidden="true" className="text-sm font-bold whitespace-nowrap">
              {x.add}
            </span>
          )}
        </button>
      </div>
      <p className="mt-3 text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}
