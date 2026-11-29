"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, panelTitle } from "./ui";

const TEXT = {
  ko: {
    options: [
      { key: "standard", label: "일반 배송", note: "2~3일, 무료" },
      { key: "express", label: "빠른 배송", note: "내일 도착, +3,000원" },
      { key: "pickup", label: "매장 픽업", note: "오늘 오후부터, 무료" },
    ],
    title: "배송 방법",
    chosen: "고른 보기: ",
    hint: " — 하나를 고르면 다른 보기는 풀려요",
  },
  en: {
    options: [
      { key: "standard", label: "Standard shipping", note: "2–3 days, free" },
      { key: "express", label: "Express shipping", note: "Arrives tomorrow, +$3" },
      { key: "pickup", label: "Store pickup", note: "From this afternoon, free" },
    ],
    title: "Shipping method",
    chosen: "Selected: ",
    hint: " — picking one clears the others",
  },
};

export default function RadioButton({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const OPTIONS = x.options;
  const id = useId();
  const [pick, setPick] = useState("standard");
  const chosen = OPTIONS.find((o) => o.key === pick)!;

  return (
    <fieldset className={`${panel} mx-auto max-w-md`}>
      <legend className={`${panelTitle} float-left w-full`}>{x.title}</legend>
      <div className="clear-both space-y-1 pt-2">
        {OPTIONS.map((o) => (
          <label key={o.key} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 hover:bg-plate">
            <input
              type="radio"
              name={`${id}-ship`}
              value={o.key}
              checked={pick === o.key}
              onChange={() => setPick(o.key)}
              className="size-5 accent-[var(--accent)]"
            />
            <span>
              <span className="block font-semibold">{o.label}</span>
              <span className="block text-sm text-ink-muted">{o.note}</span>
            </span>
          </label>
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-muted">
        {x.chosen}<span className="font-semibold text-ink">{chosen.label}</span>{x.hint}
      </p>
    </fieldset>
  );
}
