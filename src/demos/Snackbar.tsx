"use client";

import { useEffect, useState } from "react";
import { panel, secondaryBtn } from "./ui";

const MEMOS = ["회의 메모", "장보기 목록"];

export default function Snackbar() {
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
        {memos.length === 0 && <li className="py-3 text-ink-muted">메모 없음</li>}
        {memos.map((m) => (
          <li key={m} className="flex items-center justify-between gap-3 py-2">
            <span className="font-semibold">{m}</span>
            <button
              type="button"
              aria-label={`${m} 삭제`}
              onClick={() => {
                setMemos(memos.filter((x) => x !== m));
                setRemoved({ id: Date.now(), memo: m });
              }}
              className={secondaryBtn}
            >
              삭제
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
            <span>‘{removed.memo}’ 메모를 삭제했어요</span>
            <button
              type="button"
              onClick={() => {
                setMemos(MEMOS.filter((m) => m === removed.memo || memos.includes(m)));
                setHeld(false);
                setRemoved(null);
              }}
              className="h-10 rounded-lg px-3 font-bold text-canvas underline underline-offset-4"
            >
              실행 취소
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
