"use client";

import { useId, useRef, type ReactNode, type RefObject } from "react";
import { panel, panelTitle, primaryBtn, secondaryBtn } from "./ui";

/** 네이티브 <dialog>.showModal(): 초점 가두기·Esc·뒤 화면 막기·닫을 때 초점 복귀를 브라우저가 한다. */
function Dialog({ dialogRef, labelId, className, children }: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  labelId: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelId}
      // 바깥(배경) 누르기로 닫기
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className={`bg-surface text-ink backdrop:bg-black/45 motion-reduce:transition-none ${className}`}
    >
      {children}
    </dialog>
  );
}

export default function ModalVsBottomSheet() {
  const id = useId();
  const modal = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className={panel}>
        <p className={panelTitle}>모달 — 가운데서 묻기</p>
        <button type="button" onClick={() => modal.current?.showModal()} className={`${primaryBtn} mt-4`}>
          메모 삭제
        </button>
      </div>
      <div className={panel}>
        <p className={panelTitle}>바텀시트 — 아래에서 올라오는 선택지</p>
        <button type="button" onClick={() => sheet.current?.showModal()} className={`${primaryBtn} mt-4`}>
          공유
        </button>
      </div>

      <Dialog
        dialogRef={modal}
        labelId={`${id}-m`}
        className="m-auto w-[min(360px,calc(100%-32px))] rounded-[20px] p-6 transition-[opacity,scale] duration-200 starting:scale-95 starting:opacity-0"
      >
        <h4 id={`${id}-m`} className="text-lg font-bold">
          메모를 삭제할까요?
        </h4>
        <p className="mt-2 text-ink-muted">삭제한 메모는 되돌릴 수 없어요.</p>
        {/* method="dialog": 버튼을 누르면 스크립트 없이 창이 닫힌다 */}
        <form method="dialog" className="mt-6 flex justify-end gap-2">
          <button className={secondaryBtn}>취소</button>
          <button className={primaryBtn}>삭제</button>
        </form>
      </Dialog>

      <Dialog
        dialogRef={sheet}
        labelId={`${id}-s`}
        className="mx-auto mt-auto mb-0 w-full max-w-[560px] rounded-t-[20px] px-4 pt-3 pb-6 transition-[translate] duration-300 ease-out starting:translate-y-full"
      >
        <div aria-hidden="true" className="mx-auto h-1.5 w-10 rounded-full bg-line" />
        <div className="mt-3 flex items-center justify-between">
          <h4 id={`${id}-s`} className="text-lg font-bold">
            공유하기
          </h4>
          <form method="dialog">
            <button className={secondaryBtn}>닫기</button>
          </form>
        </div>
        <form method="dialog" className="mt-3">
          <ul>
            {["링크 복사", "메일로 보내기", "메시지로 보내기"].map((label) => (
              <li key={label}>
                <button className="h-12 w-full rounded-xl px-3 text-left font-semibold hover:bg-plate">{label}</button>
              </li>
            ))}
          </ul>
        </form>
      </Dialog>
    </div>
  );
}
