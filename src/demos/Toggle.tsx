"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

const SETTINGS = [
  { key: "wifi", label: "와이파이" },
  { key: "bluetooth", label: "블루투스" },
  { key: "push", label: "푸시 알림" },
];

export default function Toggle() {
  const id = useId();
  const [on, setOn] = useState<Record<string, boolean>>({ wifi: true, bluetooth: false, push: true });
  const [last, setLast] = useState("");

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <ul className="divide-y divide-line">
        {SETTINGS.map((s) => (
          <li key={s.key} className="flex items-center justify-between gap-3 py-3">
            <span id={`${id}-${s.key}`} className="font-semibold">
              {s.label}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={on[s.key]}
              aria-labelledby={`${id}-${s.key}`}
              onClick={() => {
                setOn({ ...on, [s.key]: !on[s.key] });
                setLast(`${s.label}: ${on[s.key] ? "꺼짐" : "켜짐"} — 저장 버튼 없이 바로 적용됐어요`);
              }}
              className={`relative h-8 w-[52px] shrink-0 rounded-full transition-colors motion-reduce:transition-none ${on[s.key] ? "bg-accent" : "bg-ink-muted"}`}
            >
              <span
                className={`absolute top-1 left-1 size-6 rounded-full bg-surface shadow transition-transform motion-reduce:transition-none ${on[s.key] ? "translate-x-5" : ""}`}
              />
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 min-h-5 text-sm text-ink-muted" aria-live="polite">
        {last || "누르는 순간 바로 적용돼요"}
      </p>
    </div>
  );
}
