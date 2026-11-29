"use client";

import { useId, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const TEXT = {
  ko: {
    settings: [
      { key: "wifi", label: "와이파이" },
      { key: "bluetooth", label: "블루투스" },
      { key: "push", label: "푸시 알림" },
    ],
    on: "켜짐",
    off: "꺼짐",
    applied: "저장 버튼 없이 바로 적용됐어요",
    hint: "누르는 순간 바로 적용돼요",
  },
  en: {
    settings: [
      { key: "wifi", label: "Wi-Fi" },
      { key: "bluetooth", label: "Bluetooth" },
      { key: "push", label: "Push notifications" },
    ],
    on: "On",
    off: "Off",
    applied: "applied instantly, no Save button",
    hint: "Changes apply the moment you tap",
  },
};

export default function Toggle({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const SETTINGS = x.settings;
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
                setLast(`${s.label}: ${on[s.key] ? x.off : x.on} — ${x.applied}`);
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
        {last || x.hint}
      </p>
    </div>
  );
}
