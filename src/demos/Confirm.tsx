"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

const TEXT = {
  ko: {
    item: "머그컵 외 1개",
    total: "합계 21,000원",
    confirm: "주문 확정",
    done: "주문을 확정했어요 (예시라 결제되지 않아요)",
    back: "주문 화면으로 돌아왔어요",
    title: "주문을 확정할까요?",
    desc: "확정하면 21,000원 결제가 바로 진행돼요.",
    goBack: "돌아가기",
  },
  en: {
    item: "Mug + 1 more",
    total: "Total $21.00",
    confirm: "Place order",
    done: "Order placed (this is a demo, so no payment was made)",
    back: "Back to your order",
    title: "Place this order?",
    desc: "Once you confirm, $21.00 will be charged right away.",
    goBack: "Go back",
  },
};

/** 컨펌(확인 대화 상자): 모달 <dialog>로 '할까요?'를 묻고 두 답 중 하나를 받는다. 안전한 쪽에 초점, Esc는 돌아가기. */
export default function Confirm({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const [result, setResult] = useState("");

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-semibold">{x.item}</p>
          <p className="text-sm text-ink-muted">{x.total}</p>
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
          {x.confirm}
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
          setResult(e.currentTarget.returnValue === "ok" ? x.done : x.back)
        }
        className="m-auto w-[min(380px,calc(100%-32px))] rounded-[20px] bg-surface p-6 text-ink backdrop:bg-black/45"
      >
        <h4 id={`${id}-t`} className="text-lg font-bold">
          {x.title}
        </h4>
        <p id={`${id}-d`} className="mt-2 text-ink-muted">
          {x.desc}
        </p>
        <form method="dialog" className="mt-6 flex justify-end gap-2">
          <button ref={back} value="back" className={secondaryBtn}>
            {x.goBack}
          </button>
          <button value="ok" className={primaryBtn}>
            {x.confirm}
          </button>
        </form>
      </dialog>
    </div>
  );
}
