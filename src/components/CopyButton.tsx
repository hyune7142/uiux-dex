"use client";

import { useEffect, useState } from "react";
import { dict } from "@/lib/dict";
import type { Locale } from "@/lib/i18n";

const base = "h-9 shrink-0 rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink hover:border-ink-muted";

/** small: 표 줄 안에 넣는 작은 단추(라이브러리 이름) */
export function CopyButton({ text, label, small = false, locale = "ko" }: { text: string; label: string; small?: boolean; locale?: Locale }) {
  const d = dict(locale).copy;
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(id);
  }, [state]);

  return (
    <>
      <button
        type="button"
        aria-label={d.aria(label)}
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setState("done"),
            () => setState("fail"),
          )
        }
        className={small ? base.replace("h-9", "h-7").replace("rounded-xl", "rounded-lg").replace("px-3 text-sm", "px-2 text-xs") : base}
      >
        {state === "done" ? d.done : d.copy}
      </button>
      <span role="status" className="sr-only">
        {state === "done" ? d.ok(label) : state === "fail" ? d.fail : ""}
      </span>
    </>
  );
}
