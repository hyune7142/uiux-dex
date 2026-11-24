"use client";

import { useEffect, useId, useRef, useState } from "react";
import { panel } from "./ui";

const TILES: { name: string; note?: string; big?: boolean }[] = [
  { name: "빠른 검색", note: "한 글자만 쳐도 바로", big: true },
  { name: "다크 모드" },
  { name: "오프라인" },
  { name: "공유" },
  { name: "동기화" },
];

/** 벤토 그리드: 크기가 다른 타일. 좁은 화면이면 마크업 순서(큰 타일 먼저)대로 한 줄로 쌓인다. */
export function BentoGrid() {
  const id = useId();
  const [wide, setWide] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <fieldset className="flex items-center gap-3">
        <legend className="sr-only">화면 폭</legend>
        <span className="text-sm font-bold text-ink-muted" aria-hidden="true">
          화면 폭
        </span>
        <div className="flex flex-1 rounded-xl bg-plate p-1">
          {[
            ["넓은 화면", true],
            ["좁은 화면", false],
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
      <ul className={`mx-auto mt-3 grid gap-2 ${wide ? "grid-cols-4" : "max-w-48 grid-cols-1"}`} aria-label="기능 소개">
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
      <p className="mt-3 text-xs text-ink-muted">큰 타일이 주인공이에요. 좁은 화면에서는 번호(마크업 순서)대로 쌓여요.</p>
    </div>
  );
}

const PRODUCTS = ["머그컵", "텀블러", "컵받침", "접시", "냄비", "도마", "수저", "주전자"];

/** 카드 그리드: 같은 크기 카드가 repeat(auto-fill, minmax(N, 1fr))로 폭에 맞춰 줄 수가 바뀐다. */
export function CardGrid() {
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
          카드 최소 폭
        </label>
        <output htmlFor={id} className="text-sm font-bold tabular-nums" aria-live="polite">
          {min}px → 한 줄에 {cols}개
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
      <ul ref={grid} className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${min}px, 1fr))` }} aria-label="상품">
        {PRODUCTS.map((p) => (
          <li key={p} className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="aspect-4/3 bg-accent-soft" aria-hidden="true" />
            <p className="truncate px-2 py-1.5 text-xs font-semibold">{p}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
