"use client";

import { useId, useState } from "react";
import { panel, panelTitle, primaryBtn } from "./ui";

const OPTIONS = [
  { key: "news", label: "새 기능 소식" },
  { key: "event", label: "이벤트·혜택" },
];

export default function ToggleVsCheckbox() {
  const id = useId();
  const [push, setPush] = useState(true);
  const [picked, setPicked] = useState<Record<string, boolean>>({ news: true, event: false });
  const [saved, setSaved] = useState("");

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className={panel}>
        <p className={panelTitle}>토글 — 누르면 바로 적용</p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span id={`${id}-push`} className="font-semibold">
            푸시 알림
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={push}
            aria-labelledby={`${id}-push`}
            onClick={() => setPush(!push)}
            className={`relative h-8 w-[52px] shrink-0 rounded-full transition-colors motion-reduce:transition-none ${push ? "bg-accent" : "bg-ink-muted"}`}
          >
            <span
              className={`absolute top-1 left-1 size-6 rounded-full bg-surface shadow transition-transform motion-reduce:transition-none ${push ? "translate-x-5" : ""}`}
            />
          </button>
        </div>
        <p className="mt-3 text-sm text-ink-muted" aria-live="polite">
          {push ? "켜짐 — 저장 버튼 없이 바로 적용됐어요" : "꺼짐 — 저장 버튼 없이 바로 적용됐어요"}
        </p>
      </div>

      <form
        className={panel}
        onSubmit={(e) => {
          e.preventDefault();
          const list = OPTIONS.filter((o) => picked[o.key]).map((o) => o.label);
          setSaved(list.length ? `저장했어요: ${list.join(", ")}` : "저장했어요: 받지 않음");
        }}
      >
        <fieldset>
          <legend className={panelTitle}>체크박스 — 고른 뒤 저장</legend>
          <div className="mt-3 space-y-2">
            {OPTIONS.map((o) => (
              <label key={o.key} className="flex items-center gap-3 font-semibold">
                <input
                  type="checkbox"
                  checked={picked[o.key]}
                  onChange={(e) => {
                    setPicked({ ...picked, [o.key]: e.target.checked });
                    setSaved("");
                  }}
                  className="size-5 accent-[var(--accent)]"
                />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-4 flex items-center gap-3">
          <button type="submit" className={primaryBtn}>
            저장
          </button>
          <p role="status" className="text-sm text-ink-muted">
            {saved || "저장 전에는 적용되지 않아요"}
          </p>
        </div>
      </form>
    </div>
  );
}
