"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, panelTitle, primaryBtn } from "./ui";

const TERMS = [{ key: "service" }, { key: "privacy" }, { key: "marketing" }];

const TEXT = {
  ko: {
    labels: ["이용약관 (필수)", "개인정보 처리 (필수)", "마케팅 수신 (선택)"],
    saved: (n: number) => `${n}개 동의를 저장했어요`,
    title: "약관 동의",
    all: "전체 동의",
    save: "저장",
    hint: "저장해야 적용돼요",
  },
  en: {
    labels: ["Terms of Service (required)", "Privacy Policy (required)", "Marketing emails (optional)"],
    saved: (n: number) => `Saved ${n} consent${n === 1 ? "" : "s"}`,
    title: "Terms",
    all: "Agree to all",
    save: "Save",
    hint: "Changes apply only after you save",
  },
};

export default function Checkbox({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const [picked, setPicked] = useState<Record<string, boolean>>({ service: true, privacy: false, marketing: false });
  const [saved, setSaved] = useState("");
  const all = useRef<HTMLInputElement>(null);
  const count = TERMS.filter((t) => picked[t.key]).length;

  // 중간 상태는 HTML 속성이 없어 스크립트로만 줄 수 있다
  useEffect(() => {
    if (all.current) all.current.indeterminate = count > 0 && count < TERMS.length;
  }, [count]);

  const set = (next: Record<string, boolean>) => {
    setPicked(next);
    setSaved("");
  };

  return (
    <form
      className={`${panel} mx-auto max-w-md`}
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(x.saved(count));
      }}
    >
      <fieldset>
        <legend className={panelTitle}>{x.title}</legend>
        <label className="mt-3 flex items-center gap-3 border-b border-line pb-3 font-bold">
          <input
            ref={all}
            type="checkbox"
            checked={count === TERMS.length}
            onChange={(e) => set(Object.fromEntries(TERMS.map((t) => [t.key, e.target.checked])))}
            className="size-5 accent-[var(--accent)]"
          />
          {x.all}
        </label>
        <div className="mt-3 space-y-2 pl-1">
          {TERMS.map((t, i) => (
            <label key={t.key} className="flex items-center gap-3 font-semibold">
              <input
                type="checkbox"
                checked={picked[t.key]}
                onChange={(e) => set({ ...picked, [t.key]: e.target.checked })}
                className="size-5 accent-[var(--accent)]"
              />
              {x.labels[i]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex items-center gap-3">
        <button type="submit" className={primaryBtn}>
          {x.save}
        </button>
        <p role="status" className="text-sm text-ink-muted">
          {saved || x.hint}
        </p>
      </div>
    </form>
  );
}
