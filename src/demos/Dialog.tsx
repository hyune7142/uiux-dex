"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { secondaryBtn } from "./ui";

const TEXT = {
  ko: {
    behind: "뒤 화면 — 창이 떠 있을 때 여기 버튼이 눌리는지 보세요",
    openModal: "모달로 열기",
    openModeless: "모달리스로 열기",
    behindBtn: "뒤 화면 버튼",
    clicks: (n: number) => `(${n}번 눌림)`,
    modalNote: "모달로 열림 — 뒤 화면 버튼을 눌러 보세요. 눌리지 않아요",
    modelessNote: "모달리스로 열림 — 창이 떠 있어도 뒤 화면 버튼이 눌려요",
    idle: "같은 창을 두 방식으로 열어 보세요",
    slot: "창이 뜨는 자리",
    title: "찾기",
    modal: "모달 다이얼로그",
    modeless: "모달리스 다이얼로그",
    query: "찾을 말",
    close: "닫기",
  },
  en: {
    behind: "Screen behind — check whether these buttons work while the dialog is open",
    openModal: "Open as modal",
    openModeless: "Open as modeless",
    behindBtn: "Button behind",
    clicks: (n: number) => `(clicked ${n} ${n === 1 ? "time" : "times"})`,
    modalNote: "Opened as modal — try the button behind. It won't respond",
    modelessNote: "Opened as modeless — the button behind still works while the dialog is open",
    idle: "Open the same dialog in two ways",
    slot: "Where the dialog appears",
    title: "Find",
    modal: "Modal dialog",
    modeless: "Modeless dialog",
    query: "Search for",
    close: "Close",
  },
};

/**
 * 같은 <dialog>를 showModal()(모달)과 show()(모달리스)로 열어 차이를 느끼게 한다.
 * 무대 = 왼쪽 '뒤 화면'(버튼·안내) + 오른쪽 '창 자리'. 두 방식 모두 창 자리에 떠서 안내 문구를 가리지 않는다.
 * 모달은 뒤 화면 inert·Esc·초점 복귀를 브라우저가 하고, 모달리스는 Esc·초점 복귀를 직접 한다.
 */
export default function Dialog({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const slot = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [mode, setMode] = useState<"modal" | "modeless" | null>(null);
  const [clicks, setClicks] = useState(0);

  const open = (m: "modal" | "modeless", from: HTMLButtonElement) => {
    const d = dialog.current;
    const s = slot.current;
    if (!d || !s || d.open) return;
    opener.current = from;
    setMode(m);
    if (m === "modal") {
      // 모달은 맨 위 층(top layer)에 떠서 무대 밖 기준이므로, 창 자리의 화면 좌표로 맞춘다
      const r = s.getBoundingClientRect();
      Object.assign(d.style, { position: "fixed", inset: "auto", top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, margin: "0" });
      d.showModal();
    } else {
      d.removeAttribute("style");
      d.show();
    }
  };
  const close = () => dialog.current?.close();

  return (
    <div className="grid gap-3 rounded-xl bg-surface p-3 sm:grid-cols-[minmax(0,1fr)_260px] sm:p-4">
      <div className="rounded-lg border border-dashed border-ink-muted p-3">
        <p className="text-sm font-bold text-ink-muted">{x.behind}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={(e) => open("modal", e.currentTarget)} className={secondaryBtn}>
            {x.openModal}
          </button>
          <button type="button" onClick={(e) => open("modeless", e.currentTarget)} className={secondaryBtn}>
            {x.openModeless}
          </button>
        </div>
        <button type="button" onClick={() => setClicks(clicks + 1)} className={`${secondaryBtn} mt-3`}>
          {x.behindBtn} <span className="tabular-nums">{x.clicks(clicks)}</span>
        </button>
        <p role="status" data-note className="mt-3 text-sm text-ink-muted">
          {mode === "modal"
            ? x.modalNote
            : mode === "modeless"
              ? x.modelessNote
              : x.idle}
        </p>
      </div>

      <div ref={slot} className="relative min-h-52 rounded-lg bg-plate">
        {!mode && <p className="absolute inset-0 grid place-items-center text-sm text-ink-muted">{x.slot}</p>}
        <dialog
          ref={dialog}
          aria-labelledby={`${id}-t`}
          // 모달리스는 브라우저가 Esc로 닫아 주지 않는다
          onKeyDown={(e) => e.key === "Escape" && mode === "modeless" && close()}
          onClose={() => {
            setMode(null);
            opener.current?.focus();
          }}
          className="absolute inset-0 m-0 h-auto w-full rounded-lg border border-line bg-surface p-4 text-ink shadow-xl backdrop:bg-black/45"
        >
          <p id={`${id}-t`} className="text-lg font-bold">
            {x.title}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{mode === "modal" ? x.modal : x.modeless}</p>
          <label className="mt-3 block text-sm font-semibold">
            {x.query}
            <input className="mt-1 h-10 w-full rounded-lg border border-line bg-surface px-3" />
          </label>
          <form method="dialog" className="mt-3 flex justify-end">
            <button className={secondaryBtn}>{x.close}</button>
          </form>
        </dialog>
      </div>
    </div>
  );
}
