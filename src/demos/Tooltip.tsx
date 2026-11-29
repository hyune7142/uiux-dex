"use client";

import { useEffect, useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TOOLS = [
  { key: "share", d: "M4 9v4h8V9M8 2v8M5 5l3-3 3 3" },
  { key: "delete", d: "M3 4h10M6 4V2.5h4V4M4.5 4l.7 9h5.6l.7-9" },
];

const TEXT = { ko: ["공유", "삭제"], en: ["Share", "Delete"] };

/** APG 툴팁: 올리거나 초점이 가면 뜨고, 툴팁 위로 옮겨도 유지, Esc로 닫힘(WCAG 1.4.13). */
export default function Tooltip({ locale = "ko" }: { locale?: Locale }) {
  const labels = TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={`${panel} mx-auto flex max-w-md items-center justify-center gap-6 pt-14`}>
      {TOOLS.map((t, i) => (
        <span
          key={t.key}
          className="relative"
          onMouseEnter={() => setOpen(t.key)}
          onMouseLeave={() => setOpen(null)}
        >
          <button
            type="button"
            aria-label={labels[i]}
            aria-describedby={`${id}-${t.key}`}
            onFocus={() => setOpen(t.key)}
            onBlur={() => setOpen(null)}
            className="grid size-11 place-items-center rounded-xl border border-line bg-surface hover:border-ink-muted"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={t.d} />
            </svg>
          </button>
          <span
            role="tooltip"
            id={`${id}-${t.key}`}
            hidden={open !== t.key}
            className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-canvas"
          >
            {labels[i]}
          </span>
        </span>
      ))}
    </div>
  );
}
