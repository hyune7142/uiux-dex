"use client";

import { useEffect, useState } from "react";

const base = "h-9 shrink-0 rounded-xl border border-line bg-surface px-3 text-sm font-semibold text-ink hover:border-ink-muted";

/** small: 표 줄 안에 넣는 작은 단추(라이브러리 이름) */
export function CopyButton({ text, label, small = false }: { text: string; label: string; small?: boolean }) {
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
        aria-label={`${label} 복사`}
        onClick={() =>
          navigator.clipboard.writeText(text).then(
            () => setState("done"),
            () => setState("fail"),
          )
        }
        className={small ? base.replace("h-9", "h-7").replace("rounded-xl", "rounded-lg").replace("px-3 text-sm", "px-2 text-xs") : base}
      >
        {state === "done" ? "복사됨" : "복사"}
      </button>
      <span role="status" className="sr-only">
        {state === "done" ? `${label}을 복사했어요` : state === "fail" ? "복사하지 못했어요. 직접 선택해 복사해 주세요" : ""}
      </span>
    </>
  );
}
