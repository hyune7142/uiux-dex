"use client";

import { useEffect, useRef, useState } from "react";
import { panel, panelTitle, primaryBtn } from "./ui";

const TERMS = [
  { key: "service", label: "이용약관 (필수)" },
  { key: "privacy", label: "개인정보 처리 (필수)" },
  { key: "marketing", label: "마케팅 수신 (선택)" },
];

export default function Checkbox() {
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
        setSaved(`${count}개 동의를 저장했어요`);
      }}
    >
      <fieldset>
        <legend className={panelTitle}>약관 동의</legend>
        <label className="mt-3 flex items-center gap-3 border-b border-line pb-3 font-bold">
          <input
            ref={all}
            type="checkbox"
            checked={count === TERMS.length}
            onChange={(e) => set(Object.fromEntries(TERMS.map((t) => [t.key, e.target.checked])))}
            className="size-5 accent-[var(--accent)]"
          />
          전체 동의
        </label>
        <div className="mt-3 space-y-2 pl-1">
          {TERMS.map((t) => (
            <label key={t.key} className="flex items-center gap-3 font-semibold">
              <input
                type="checkbox"
                checked={picked[t.key]}
                onChange={(e) => set({ ...picked, [t.key]: e.target.checked })}
                className="size-5 accent-[var(--accent)]"
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 flex items-center gap-3">
        <button type="submit" className={primaryBtn}>
          저장
        </button>
        <p role="status" className="text-sm text-ink-muted">
          {saved || "저장해야 적용돼요"}
        </p>
      </div>
    </form>
  );
}
