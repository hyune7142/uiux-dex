"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const STYLES = [
  { key: "bold", mark: "B", cls: "font-bold" },
  { key: "italic", mark: "I", cls: "italic" },
  { key: "underline", mark: "U", cls: "underline" },
] as const;

const TEXT = {
  ko: {
    labels: { bold: "굵게", italic: "기울임", underline: "밑줄" },
    group: "글자 모양",
    on: "켜진 것: ",
    none: "없음",
    sample: "토글 버튼은 눌린 채로 남아요.",
  },
  en: {
    labels: { bold: "Bold", italic: "Italic", underline: "Underline" },
    group: "Text style",
    on: "On: ",
    none: "None",
    sample: "Toggle buttons stay pressed.",
  },
};
type Key = (typeof STYLES)[number]["key"];

/** 토글 버튼 그룹: 버튼마다 따로 눌림/안 눌림(aria-pressed). 이름은 그대로 두고 상태만 바뀐다. 여러 개를 함께 켤 수 있다. */
export default function ToggleButtonGroup({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const [on, setOn] = useState<Record<Key, boolean>>({ bold: true, italic: false, underline: false });

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div role="group" aria-label={x.group} className="inline-flex rounded-xl border border-line bg-plate p-1">
        {STYLES.map((s) => (
          <button
            key={s.key}
            type="button"
            aria-pressed={on[s.key]}
            aria-label={x.labels[s.key]}
            title={x.labels[s.key]}
            onClick={() => setOn((o) => ({ ...o, [s.key]: !o[s.key] }))}
            className={`grid size-10 place-items-center rounded-lg text-lg ${s.cls} ${on[s.key] ? "bg-accent text-accent-ink" : "text-ink hover:bg-surface"}`}
          >
            <span aria-hidden="true">{s.mark}</span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-muted">
        {x.on}
        {STYLES.filter((s) => on[s.key]).map((s) => x.labels[s.key]).join(", ") || x.none}
      </p>
      <p
        className={`mt-3 rounded-xl bg-plate p-3 text-lg ${STYLES.filter((s) => on[s.key])
          .map((s) => s.cls)
          .join(" ")}`}
      >
        {x.sample}
      </p>
    </div>
  );
}
