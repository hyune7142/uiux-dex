"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { panel } from "./ui";

const COLUMNS = [
  { key: "ampm", label: "오전·오후", items: ["오전", "오후"] },
  { key: "hour", label: "시", items: Array.from({ length: 12 }, (_, i) => String(i + 1)) },
  { key: "min", label: "분", items: Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, "0")) },
] as const;

const ROW = 40; // 줄 높이(px). 가운데 줄이 선택된 값

/** 휠 피커: 칸마다 APG 목록 상자(role="listbox"). ↑/↓·Home/End로 고르고, 선택된 줄이 늘 가운데에 온다. */
export default function Picker() {
  const id = useId();
  const [sel, setSel] = useState<number[]>([1, 1, 6]); // 오후 2:30

  const set = (col: number, i: number) => setSel((s) => s.map((v, c) => (c === col ? i : v)));

  const onKey = (col: number) => (e: KeyboardEvent) => {
    const n = COLUMNS[col].items.length;
    const cur = sel[col];
    const next = { ArrowDown: Math.min(cur + 1, n - 1), ArrowUp: Math.max(cur - 1, 0), Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    set(col, next);
  };

  const [ampm, hour, min] = sel.map((v, c) => COLUMNS[c].items[v]);

  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <p id={`${id}-t`} className="font-semibold">
        알람 시간
      </p>
      <div role="group" aria-labelledby={`${id}-t`} className="relative mt-3 flex justify-center gap-2 rounded-xl bg-plate p-2">
        {/* 가운데 줄 표시 */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-2 top-1/2 -mt-5 h-10 rounded-lg bg-surface" />
        {COLUMNS.map((c, col) => (
          <div
            key={c.key}
            role="listbox"
            tabIndex={0}
            aria-label={c.label}
            aria-activedescendant={`${id}-${c.key}-${sel[col]}`}
            onKeyDown={onKey(col)}
            className="relative h-30 w-20 overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ul
              className="transition-transform duration-200 ease-out motion-reduce:transition-none"
              style={{ transform: `translateY(${ROW - sel[col] * ROW}px)` }}
            >
              {c.items.map((item, i) => (
                <li
                  key={item}
                  id={`${id}-${c.key}-${i}`}
                  role="option"
                  aria-selected={sel[col] === i}
                  onClick={() => set(col, i)}
                  className={`flex h-10 cursor-pointer items-center justify-center text-lg tabular-nums ${
                    sel[col] === i ? "font-bold text-ink" : "text-ink-muted"
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 text-sm">
        고른 시간:{" "}
        <strong className="tabular-nums">
          {ampm} {hour}:{min}
        </strong>
      </p>
      <p className="mt-1 text-xs text-ink-muted">칸에 초점을 두고 ↑/↓로 돌려요. 줄을 눌러도 돼요.</p>
    </div>
  );
}
