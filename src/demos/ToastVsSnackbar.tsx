"use client";

import { useEffect, useState } from "react";
import { panel, panelTitle, primaryBtn, secondaryBtn } from "./ui";

type Note = { id: number; kind: "toast" | "snackbar"; text: string };

export default function ToastVsSnackbar() {
  const [note, setNote] = useState<Note | null>(null);
  const [memo, setMemo] = useState(true);
  const [held, setHeld] = useState(false);

  // 토스트 3초, 스낵바 6초. 마우스·초점이 머무는 동안은 사라지지 않는다 (WCAG 2.2.1)
  useEffect(() => {
    if (!note || held) return;
    const id = setTimeout(() => setNote(null), note.kind === "toast" ? 3000 : 6000);
    return () => clearTimeout(id);
  }, [note, held]);

  const show = (kind: Note["kind"], text: string) => setNote({ id: Date.now(), kind, text });

  return (
    <div className="relative">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className={panel}>
          <p className={panelTitle}>토스트 — 읽기만 하는 알림</p>
          <button type="button" onClick={() => show("toast", "저장됐어요")} className={`${primaryBtn} mt-4`}>
            저장하기
          </button>
        </div>
        <div className={panel}>
          <p className={panelTitle}>스낵바 — 동작 버튼 하나</p>
          <div className="mt-4 flex items-center gap-3">
            {memo ? (
              <>
                <span className="font-semibold">회의 메모</span>
                <button
                  type="button"
                  onClick={() => {
                    setMemo(false);
                    show("snackbar", "메모를 삭제했어요");
                  }}
                  className={secondaryBtn}
                >
                  삭제
                </button>
              </>
            ) : (
              <span className="text-ink-muted">메모 없음</span>
            )}
          </div>
        </div>
      </div>

      {/* 알림 영역은 늘 있고 내용만 바뀐다 — 화면 낭독기가 놓치지 않게 */}
      <div role="status" className="mt-4 flex min-h-12 justify-center">
        {note && (
          <div
            key={note.id}
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
            className="flex min-h-12 items-center gap-4 rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-canvas shadow-lg transition-[opacity,translate] duration-200 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none"
          >
            <span>{note.text}</span>
            {note.kind === "snackbar" && (
              <button
                type="button"
                onClick={() => {
                  setMemo(true);
                  setHeld(false);
                  setNote(null);
                }}
                className="h-9 rounded-lg px-2 font-bold text-canvas underline underline-offset-4"
              >
                실행 취소
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
