"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

const TEXT = {
  ko: {
    account: "내 계정",
    open: "계정 삭제",
    deleted: "삭제했어요 (예시라 실제로 지우지 않아요)",
    canceled: "취소했어요",
    title: "계정을 삭제할까요?",
    desc: "모든 메모와 설정이 지워지고 되돌릴 수 없어요.",
    cancel: "취소",
    del: "삭제",
  },
  en: {
    account: "My account",
    open: "Delete account",
    deleted: "Deleted (this is a demo, so nothing was actually removed)",
    canceled: "Canceled",
    title: "Delete your account?",
    desc: "All your notes and settings will be erased. This can't be undone.",
    cancel: "Cancel",
    del: "Delete",
  },
};

/** APG 경고 대화 상자: role="alertdialog", 내용까지 읽히게 describedby, 되돌릴 수 있는 쪽에 초점, 바깥 누르기로 닫히지 않음. */
export default function Alert({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const [result, setResult] = useState("");

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">{x.account}</span>
        <button
          type="button"
          onClick={() => {
            setResult("");
            if (!dialog.current) return;
            dialog.current.returnValue = ""; // Esc로 닫으면 지난 답이 남지 않게
            dialog.current.showModal();
            cancel.current?.focus();
          }}
          className={primaryBtn}
        >
          {x.open}
        </button>
      </div>
      <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
        {result}
      </p>
      <dialog
        ref={dialog}
        role="alertdialog"
        aria-labelledby={`${id}-t`}
        aria-describedby={`${id}-d`}
        onClose={(e) =>
          setResult(e.currentTarget.returnValue === "delete" ? x.deleted : x.canceled)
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
          <button ref={cancel} value="cancel" className={secondaryBtn}>
            {x.cancel}
          </button>
          <button value="delete" className={primaryBtn}>
            {x.del}
          </button>
        </form>
      </dialog>
    </div>
  );
}
