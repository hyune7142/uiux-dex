"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, secondaryBtn } from "./ui";

const TEXT = {
  ko: { memos: ["회의 메모", "장보기 목록"], empty: "메모 없음", del: "삭제", delOf: (m: string) => `${m} 삭제`, removed: (m: string) => `‘${m}’ 메모를 삭제했어요`, undo: "실행 취소" },
  en: { memos: ["Meeting notes", "Shopping list"], empty: "No notes", del: "Delete", delOf: (m: string) => `Delete ${m}`, removed: (m: string) => `Deleted ‘${m}’`, undo: "Undo" },
};

export default function Snackbar({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const MEMOS = x.memos;
  const [memos, setMemos] = useState(MEMOS);
  const [removed, setRemoved] = useState<{ id: number; memo: string } | null>(null);
  const [held, setHeld] = useState(false);

  // 6초 뒤 사라지되, 마우스·초점이 머무는 동안은 기다린다 (WCAG 2.2.1)
  useEffect(() => {
    if (!removed || held) return;
    const id = setTimeout(() => setRemoved(null), 6000);
    return () => clearTimeout(id);
  }, [removed, held]);

  return (
    <div>
      <ul className={`${panel} mx-auto max-w-md divide-y divide-line py-1`}>
        {memos.length === 0 && <li className="py-3 text-ink-muted">{x.empty}</li>}
        {memos.map((m) => (
          <li key={m} className="flex items-center justify-between gap-3 py-2">
            <span className="font-semibold">{m}</span>
            <button
              type="button"
              aria-label={x.delOf(m)}
              onClick={() => {
                setMemos(memos.filter((n) => n !== m));
                setRemoved({ id: Date.now(), memo: m });
              }}
              className={secondaryBtn}
            >
              {x.del}
            </button>
          </li>
        ))}
      </ul>
      <div role="status" className="mt-4 flex min-h-14 justify-center">
        {removed && (
          <div
            key={removed.id}
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
            className="flex min-h-14 w-full max-w-md items-center justify-between gap-4 rounded-xl bg-ink py-2 pr-2 pl-4 text-sm font-semibold text-canvas shadow-lg transition-[opacity,translate] duration-200 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
          >
            <span>{x.removed(removed.memo)}</span>
            <button
              type="button"
              onClick={() => {
                setMemos(MEMOS.filter((m) => m === removed.memo || memos.includes(m)));
                setHeld(false);
                setRemoved(null);
              }}
              className="h-10 rounded-lg px-3 font-bold text-canvas underline underline-offset-4"
            >
              {x.undo}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
