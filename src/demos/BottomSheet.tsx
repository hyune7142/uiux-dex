"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

const CLOSE_AT = 80; // 이만큼 끌어내리면 닫는다

const TEXT = {
  ko: {
    photo: "사진 1장",
    share: "공유",
    title: "공유하기",
    close: "닫기",
    actions: ["링크 복사", "메일로 보내기", "메시지로 보내기"],
    hint: "손잡이를 끌어내려도 닫혀요",
  },
  en: {
    photo: "1 photo",
    share: "Share",
    title: "Share",
    close: "Close",
    actions: ["Copy link", "Send by email", "Send by message"],
    hint: "You can also drag the handle down to close",
  },
};

export default function BottomSheet({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const sheet = useRef<HTMLDialogElement>(null);
  const startY = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);

  const end = () => {
    if (drag > CLOSE_AT) sheet.current?.close();
    startY.current = null;
    setDrag(0);
  };

  return (
    <div className={`${panel} mx-auto flex max-w-md items-center justify-between gap-3`}>
      <span className="font-semibold">{x.photo}</span>
      <button type="button" onClick={() => sheet.current?.showModal()} className={primaryBtn}>
        {x.share}
      </button>
      <dialog
        ref={sheet}
        aria-labelledby={`${id}-t`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        style={drag ? { translate: `0 ${drag}px` } : undefined}
        className={`mx-auto mt-auto mb-0 w-full max-w-[560px] rounded-t-[20px] bg-surface px-4 pt-2 pb-6 text-ink backdrop:bg-black/45 starting:translate-y-full motion-reduce:transition-none ${drag ? "" : "transition-[translate] duration-300 ease-out"}`}
      >
        {/* 손잡이: 끌어내려 닫기. 키보드·화면 낭독기는 아래 '닫기' 버튼을 쓴다 */}
        <div
          aria-hidden="true"
          data-handle
          className="flex h-8 cursor-grab touch-none items-center justify-center"
          onPointerDown={(e) => {
            startY.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => startY.current !== null && setDrag(Math.max(0, e.clientY - startY.current))}
          onPointerUp={end}
          onPointerCancel={end}
        >
          <div className="h-1.5 w-10 rounded-full bg-line" />
        </div>
        <div className="flex items-center justify-between">
          <h4 id={`${id}-t`} className="text-lg font-bold">
            {x.title}
          </h4>
          <form method="dialog">
            <button className={secondaryBtn}>{x.close}</button>
          </form>
        </div>
        <form method="dialog" className="mt-3">
          <ul>
            {x.actions.map((label) => (
              <li key={label}>
                <button className="h-12 w-full rounded-xl px-3 text-left font-semibold hover:bg-plate">{label}</button>
              </li>
            ))}
          </ul>
        </form>
        <p className="mt-2 text-center text-sm text-ink-muted">{x.hint}</p>
      </dialog>
    </div>
  );
}
