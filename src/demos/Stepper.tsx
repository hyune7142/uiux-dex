"use client";

import { useId, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const MIN = 1;
const MAX = 10;
const PRICE = 4500;

const TEXT = {
  ko: {
    label: "아메리카노 수량",
    dec: "수량 줄이기",
    inc: "수량 늘리기",
    cups: (n: number) => `${n}잔`,
    total: "합계",
    max: "한 번에 최대 10잔까지 담을 수 있어요.",
    hint: "숫자에 초점을 두고 ↑/↓, Home/End로도 바꿀 수 있어요.",
  },
  en: {
    label: "Americano quantity",
    dec: "Decrease quantity",
    inc: "Increase quantity",
    cups: (n: number) => (n === 1 ? "1 cup" : `${n} cups`),
    total: "Total",
    max: "You can add up to 10 cups at a time.",
    hint: "With the number focused, you can also use ↑/↓ and Home/End.",
  },
};

const btn =
  "grid size-11 place-items-center rounded-xl border border-line bg-surface text-xl font-bold text-ink hover:border-ink-muted disabled:cursor-not-allowed disabled:opacity-40";

/** APG 스핀 버튼: 가운데 숫자가 role="spinbutton", ↑/↓·Home/End. −/+ 버튼은 이름을 aria-label로. */
export default function Stepper({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const [n, setN] = useState(1);
  const set = (x: number) => setN(Math.min(MAX, Math.max(MIN, x)));

  const onKey = (e: KeyboardEvent) => {
    const next = { ArrowUp: n + 1, ArrowDown: n - 1, Home: MIN, End: MAX, PageUp: n + 5, PageDown: n - 5 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    set(next);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p id={`${id}-l`} className="text-sm font-bold text-ink-muted">
        {x.label}
      </p>
      <div className="mt-2 flex items-center gap-3">
        <button type="button" aria-label={x.dec} className={btn} disabled={n <= MIN} onClick={() => set(n - 1)}>
          −
        </button>
        <div
          role="spinbutton"
          tabIndex={0}
          aria-labelledby={`${id}-l`}
          aria-valuenow={n}
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuetext={x.cups(n)}
          onKeyDown={onKey}
          className="grid h-11 w-16 place-items-center rounded-xl bg-plate text-lg font-bold tabular-nums"
        >
          {n}
        </div>
        <button type="button" aria-label={x.inc} className={btn} disabled={n >= MAX} onClick={() => set(n + 1)}>
          +
        </button>
        <p className="ml-auto text-right text-sm">
          <span className="block text-ink-muted">{x.total}</span>
          <strong className="tabular-nums">
            {locale === "en" ? `$${((n * PRICE) / 1000).toFixed(2)}` : <>{(n * PRICE).toLocaleString("ko-KR")}원</>}
          </strong>
        </p>
      </div>
      <p className="mt-3 text-xs text-ink-muted" aria-live="polite">
        {n >= MAX ? x.max : x.hint}
      </p>
    </div>
  );
}
