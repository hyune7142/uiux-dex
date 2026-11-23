"use client";

import { useId, useRef } from "react";
import { panel, primaryBtn, secondaryBtn } from "./ui";

/** 네이티브 <dialog>.showModal(): 초점 가두기·Esc·뒤 화면 막기·닫을 때 초점 복귀를 브라우저가 한다. */
export default function Modal() {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className={`${panel} mx-auto flex max-w-md items-center justify-between gap-3`}>
      <span className="font-semibold">회의 메모</span>
      <button type="button" onClick={() => dialog.current?.showModal()} className={primaryBtn}>
        메모 삭제
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-t`}
        // 바깥(배경) 누르기로 닫기
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(360px,calc(100%-32px))] rounded-[20px] bg-surface p-6 text-ink transition-[opacity,scale] duration-200 backdrop:bg-black/45 starting:scale-95 starting:opacity-0 motion-reduce:transition-none"
      >
        <h4 id={`${id}-t`} className="text-lg font-bold">
          메모를 삭제할까요?
        </h4>
        <p className="mt-2 text-ink-muted">삭제한 메모는 되돌릴 수 없어요. 답하기 전에는 뒤 화면을 누를 수 없어요.</p>
        {/* method="dialog": 버튼을 누르면 스크립트 없이 창이 닫힌다 */}
        <form method="dialog" className="mt-6 flex justify-end gap-2">
          <button className={secondaryBtn}>취소</button>
          <button className={primaryBtn}>삭제</button>
        </form>
      </dialog>
    </div>
  );
}
