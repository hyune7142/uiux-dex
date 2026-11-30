"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: { label: "화면 밝기", hint: "손잡이를 끌거나 ←/→, Home/End로 바꿔 보세요." },
  en: { label: "Screen brightness", hint: "Drag the handle or use ←/→ and Home/End to change it." },
};

/** 네이티브 range 슬라이더: 끌기·←/→·Home/End를 브라우저가 처리, 단위는 aria-valuetext로. */
export default function Slider({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const [v, setV] = useState(70);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-bold text-ink-muted">
          {x.label}
        </label>
        <output htmlFor={id} className="text-sm font-bold text-ink tabular-nums">
          {v}%
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        step={5}
        value={v}
        aria-valuetext={`${v}%`}
        onChange={(e) => setV(Number(e.target.value))}
        className="mt-2 h-8 w-full cursor-pointer accent-accent"
      />
      {/* 결과가 바로 바뀌는 것이 슬라이더의 쓸모 */}
      <div className="mt-3 grid h-24 place-items-center rounded-xl bg-plate" aria-hidden="true">
        <span
          className="grid size-16 place-items-center rounded-full bg-accent text-2xl text-accent-ink"
          style={{ opacity: 0.15 + (v / 100) * 0.85 }}
        >
          ☀
        </span>
      </div>
      <p className="mt-3 text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}
