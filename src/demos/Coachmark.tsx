"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

const TOOLS = [
  { key: "search", d: "M7 12A5 5 0 107 2a5 5 0 000 10zM11 11l3 3" },
  { key: "filter", d: "M2 4h12M4.5 8h7M7 12h2" },
  { key: "save", d: "M3 3h8l2 2v8H3zM5 3v3h5V3" },
];

const TEXT = {
  ko: {
    tools: [
      { label: "검색", tip: "찾는 메모를 글자로 바로 찾아요." },
      { label: "필터", tip: "중요 표시한 메모만 골라 봐요." },
      { label: "저장", tip: "다른 기기에서도 이어서 써요." },
    ],
    app: "메모",
    start: "사용법 보기",
    skip: "건너뛰기",
    next: "다음",
    done: "완료",
  },
  en: {
    tools: [
      { label: "Search", tip: "Find a note right away by typing." },
      { label: "Filter", tip: "Show only notes you starred." },
      { label: "Save", tip: "Pick up where you left off on other devices." },
    ],
    app: "Notes",
    start: "Show me how",
    skip: "Skip",
    next: "Next",
    done: "Done",
  },
};

/** 코치마크: 화면을 어둡게 덮고 버튼 하나를 밝혀 짚는다. 말풍선은 role="dialog", 초점은 안에서만 돌고 Esc는 건너뛰기. */
export default function Coachmark({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const id = useId();
  const [step, setStep] = useState<number | null>(null);
  const start = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const opened = useRef(false);

  useEffect(() => {
    if (step !== null) {
      opened.current = true;
      next.current?.focus();
    } else if (opened.current) start.current?.focus(); // 끝나면 시작한 곳으로
  }, [step]);

  const end = () => setStep(null);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault(); // 상세 창까지 닫히지 않게
      end();
    }
    if (e.key === "Tab") {
      // 말풍선 안의 버튼 둘 사이에서만 돈다
      const btns = [...bubble.current!.querySelectorAll("button")];
      const i = btns.indexOf(document.activeElement as HTMLButtonElement);
      e.preventDefault();
      btns[(i + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus();
    }
  };

  const t = step === null ? null : x.tools[step];

  return (
    <div className={`${panel} relative mx-auto max-w-md overflow-hidden`}>
      <div className="flex items-center justify-between rounded-xl bg-plate px-3 py-2">
        <span className="font-bold">{x.app}</span>
        <div className="flex gap-2">
          {TOOLS.map((tool, i) => (
            <button
              key={tool.key}
              type="button"
              aria-label={x.tools[i].label}
              tabIndex={step === null ? 0 : -1}
              className={`grid size-10 place-items-center rounded-xl border border-line bg-surface ${
                step === i ? "relative z-20 outline-3 outline-offset-2 outline-accent" : ""
              }`}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d={tool.d} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 space-y-2" aria-hidden="true">
        <div className="h-3 w-4/5 rounded bg-plate" />
        <div className="h-3 w-3/5 rounded bg-plate" />
      </div>
      <button ref={start} type="button" onClick={() => setStep(0)} className={`${secondaryBtn} mt-4`}>
        {x.start}
      </button>

      {t && step !== null && (
        <>
          <div className="absolute inset-0 z-10 bg-black/50" onClick={end} aria-hidden="true" />
          <div
            ref={bubble}
            role="dialog"
            aria-labelledby={`${id}-t`}
            aria-describedby={`${id}-d`}
            onKeyDown={onKey}
            className="absolute top-18 right-3 z-30 w-64 rounded-2xl bg-surface p-4 text-ink shadow-xl"
          >
            <p className="text-xs font-bold text-ink-muted tabular-nums">
              {step + 1} / {TOOLS.length}
            </p>
            <h4 id={`${id}-t`} className="mt-1 font-bold">
              {t.label}
            </h4>
            <p id={`${id}-d`} className="mt-1 text-sm">
              {t.tip}
            </p>
            <div className="mt-3 flex justify-end gap-2">
              <button type="button" onClick={end} className="h-10 rounded-xl px-3 text-sm font-semibold text-ink-muted">
                {x.skip}
              </button>
              <button ref={next} type="button" onClick={() => setStep(step + 1 < TOOLS.length ? step + 1 : null)} className={primaryBtn}>
                {step + 1 < TOOLS.length ? x.next : x.done}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
