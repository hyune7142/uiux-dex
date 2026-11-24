"use client";

import { useId, useRef, useState } from "react";
import { panel, primaryBtn, secondaryBtn } from "./ui";

/** 컨펌(확인 대화 상자): 모달 <dialog>로 '할까요?'를 묻고 두 답 중 하나를 받는다. 안전한 쪽에 초점, Esc는 돌아가기. */
export default function Confirm() {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const [result, setResult] = useState("");

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold">머그컵 외 1개</p>
          <p className="text-sm text-ink-muted">합계 21,000원</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setResult("");
            if (!dialog.current) return;
            dialog.current.returnValue = "";
            dialog.current.showModal();
            back.current?.focus();
          }}
          className={primaryBtn}
        >
          주문 확정
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
        {result}
      </p>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-t`}
        aria-describedby={`${id}-d`}
        onClose={(e) =>
          setResult(e.currentTarget.returnValue === "ok" ? "주문을 확정했어요 (예시라 결제되지 않아요)" : "주문 화면으로 돌아왔어요")
        }
        className="m-auto w-[min(380px,calc(100%-32px))] rounded-[20px] bg-surface p-6 text-ink backdrop:bg-black/45"
      >
        <h4 id={`${id}-t`} className="text-lg font-bold">
          주문을 확정할까요?
        </h4>
        <p id={`${id}-d`} className="mt-2 text-ink-muted">
          확정하면 21,000원 결제가 바로 진행돼요.
        </p>
        <form method="dialog" className="mt-6 flex justify-end gap-2">
          <button ref={back} value="back" className={secondaryBtn}>
            돌아가기
          </button>
          <button value="ok" className={primaryBtn}>
            주문 확정
          </button>
        </form>
      </dialog>
    </div>
  );
}
