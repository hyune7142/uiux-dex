"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

type Tile = { name: string; note?: string; big?: boolean };

const TEXT = {
  ko: {
    tiles: [
      { name: "빠른 검색", note: "한 글자만 쳐도 바로", big: true },
      { name: "다크 모드" },
      { name: "오프라인" },
      { name: "공유" },
      { name: "동기화" },
    ] as Tile[],
    width: "화면 폭",
    wide: "넓은 화면",
    narrow: "좁은 화면",
    list: "기능 소개",
    note: "큰 타일이 주인공이에요. 좁은 화면에서는 번호(마크업 순서)대로 쌓여요.",
  },
  en: {
    tiles: [
      { name: "Instant search", note: "Results from the first letter", big: true },
      { name: "Dark mode" },
      { name: "Offline" },
      { name: "Sharing" },
      { name: "Sync" },
    ] as Tile[],
    width: "Screen width",
    wide: "Wide screen",
    narrow: "Narrow screen",
    list: "Features",
    note: "The big tile is the star. On narrow screens, tiles stack in number (markup) order.",
  },
};

/** 벤토 그리드: 크기가 다른 타일. 좁은 화면이면 마크업 순서(큰 타일 먼저)대로 한 줄로 쌓인다. */
export function BentoGrid({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const TILES = x.tiles;
  const id = useId();
  const [wide, setWide] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <fieldset className="flex items-center gap-3">
        <legend className="sr-only">{x.width}</legend>
        <span className="text-sm font-bold text-ink-muted" aria-hidden="true">
          {x.width}
        </span>
        <div className="flex flex-1 rounded-xl bg-plate p-1">
          {[
            [x.wide, true],
            [x.narrow, false],
          ].map(([label, val]) => (
            <label
              key={String(label)}
              className="flex h-9 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold text-ink-muted has-checked:bg-surface has-checked:text-ink has-checked:shadow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input type="radio" name={`${id}-w`} className="sr-only" checked={wide === val} onChange={() => setWide(val as boolean)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <ul className={`mx-auto mt-3 grid gap-2 ${wide ? "grid-cols-4" : "max-w-48 grid-cols-1"}`} aria-label={x.list}>
        {TILES.map((t, i) => (
          <li
            key={t.name}
            className={`flex min-w-0 flex-col justify-end rounded-2xl p-2.5 break-keep ${
              t.big ? `bg-accent text-accent-ink ${wide ? "col-span-2 row-span-2 min-h-36" : "min-h-24"}` : "min-h-16 bg-plate"
            }`}
          >
            <span className={`text-xs font-semibold ${t.big ? "" : "text-ink-muted"}`}>{i + 1}</span>
            <strong className={t.big ? "text-lg" : "text-[13px]"}>{t.name}</strong>
            {/* 작은 타일은 이름만 — 크기 차이가 곧 중요도 차이 */}
            {t.big && <span className="text-xs">{t.note}</span>}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ink-muted">{x.note}</p>
    </div>
  );
}

const CARD_TEXT = {
  ko: {
    products: ["머그컵", "텀블러", "컵받침", "접시", "냄비", "도마", "수저", "주전자"],
    minWidth: "카드 최소 폭",
    perRow: (n: number) => `한 줄에 ${n}개`,
    list: "상품",
  },
  en: {
    products: ["Mug", "Tumbler", "Coaster", "Plate", "Pot", "Cutting board", "Cutlery", "Kettle"],
    minWidth: "Minimum card width",
    perRow: (n: number) => `${n} per row`,
    list: "Products",
  },
};

/** 카드 그리드: 같은 크기 카드가 repeat(auto-fill, minmax(N, 1fr))로 폭에 맞춰 줄 수가 바뀐다. */
export function CardGrid({ locale = "ko" }: { locale?: Locale }) {
  const tx = CARD_TEXT[locale];
  const id = useId();
  const [min, setMin] = useState(120);
  const [cols, setCols] = useState(0);
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = grid.current!;
    const count = () => setCols(getComputedStyle(el).gridTemplateColumns.split(" ").filter(Boolean).length);
    count();
    const ro = new ResizeObserver(count);
    ro.observe(el);
    return () => ro.disconnect();
  }, [min]);

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-bold text-ink-muted">
          {tx.minWidth}
        </label>
        <output htmlFor={id} className="text-sm font-bold tabular-nums" aria-live="polite">
          {min}px → {tx.perRow(cols)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={80}
        max={220}
        step={20}
        value={min}
        aria-valuetext={`${min}px`}
        onChange={(e) => setMin(Number(e.target.value))}
        className="mt-1 h-8 w-full cursor-pointer accent-accent"
      />
      <ul ref={grid} className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }} aria-label={tx.list}>
        {tx.products.map((p) => (
          <li key={p} className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="aspect-4/3 bg-accent-soft" aria-hidden="true" />
            <p className="truncate px-2 py-1.5 text-xs font-semibold">{p}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
