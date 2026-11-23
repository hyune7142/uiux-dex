"use client";

import { useId, useRef, useState } from "react";
import { primaryBtn, secondaryBtn } from "./ui";

/** 레이어 팝업: 뒤를 막지 않는 비모달 <dialog>(show). Esc 닫기와 초점 복귀는 비모달이라 직접 한다. */
export default function Popup() {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [skip, setSkip] = useState(false);
  const [note, setNote] = useState("");

  const close = () => {
    dialog.current?.close();
    setNote(skip ? "오늘은 다시 뜨지 않아요 (예시라 실제로 저장하지 않아요)" : "");
    opener.current?.focus();
  };

  return (
    <div>
      <div className="relative h-64 overflow-hidden rounded-xl border border-line bg-surface p-4">
        <p className="font-bold">쇼핑몰 첫 화면</p>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-2.5 w-2/3 rounded bg-plate" />
          <div className="h-2.5 w-1/2 rounded bg-plate" />
          <div className="h-16 w-full rounded-lg bg-plate" />
        </div>
        <button
          ref={opener}
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            setSkip(false);
            setNote("");
            dialog.current?.show();
          }}
          className={`${secondaryBtn} mt-3`}
        >
          페이지에 다시 들어오기
        </button>
        <dialog
          ref={dialog}
          aria-labelledby={`${id}-t`}
          onKeyDown={(e) => e.key === "Escape" && close()}
          className="absolute inset-auto right-3 bottom-3 m-0 w-[min(250px,calc(100%-24px))] rounded-xl border border-line bg-surface p-4 text-ink shadow-xl"
        >
          <p id={`${id}-t`} className="font-bold">
            점검 안내
          </p>
          <p className="mt-1 text-sm text-ink-muted">12월 1일 새벽 2~4시에 서비스를 잠시 멈춰요.</p>
          <label className="mt-3 flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={skip}
              onChange={(e) => setSkip(e.target.checked)}
              className="size-4 accent-[var(--accent)]"
            />
            오늘 하루 보지 않기
          </label>
          <button type="button" onClick={close} className={`${primaryBtn} mt-3 h-9 w-full`}>
            닫기
          </button>
        </dialog>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
        {note || "뒤 화면을 막지 않아 팝업이 떠 있어도 다른 곳을 누를 수 있어요"}
      </p>
    </div>
  );
}
