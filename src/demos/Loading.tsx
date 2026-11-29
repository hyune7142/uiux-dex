"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, secondaryBtn } from "./ui";

// 스피너·스켈레톤·진행 막대가 함께 쓰는 "불러오기" 흉내
const ITEMS_BY_LOCALE = {
  ko: [
    { name: "라탄 바구니", price: "18,000원" },
    { name: "리넨 쿠션", price: "24,000원" },
    { name: "도자기 컵", price: "12,000원" },
  ],
  en: [
    { name: "Rattan basket", price: "$18.00" },
    { name: "Linen cushion", price: "$24.00" },
    { name: "Ceramic cup", price: "$12.00" },
  ],
};
const ITEMS = ITEMS_BY_LOCALE.ko;

const TEXT = {
  ko: {
    refresh: "새로고침",
    loading: "불러오는 중…",
    spinLoading: "불러오는 중",
    spinDone: "목록을 다 불러왔어요",
    reload: "다시 불러오기",
    skelLoading: "상품을 불러오는 중",
    skelDone: "상품을 다 불러왔어요",
    skelNote: "틀과 실제 목록의 자리가 같아 바뀔 때 화면이 밀리지 않아요.",
  },
  en: {
    refresh: "Refresh",
    loading: "Loading…",
    spinLoading: "Loading",
    spinDone: "List loaded",
    reload: "Reload",
    skelLoading: "Loading products",
    skelDone: "Products loaded",
    skelNote: "The placeholders sit exactly where the real list goes, so nothing shifts when it swaps in.",
  },
};

function useLoad(ms: number) {
  // init: 처음 화면(이미 불러온 상태), loading, done: 다시 불러오기를 마침
  const [state, setState] = useState<"init" | "loading" | "done">("init");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const start = () => {
    clearTimeout(timer.current);
    setState("loading");
    timer.current = setTimeout(() => setState("done"), ms);
  };
  return [state, start] as const;
}

function List({ locale = "ko" }: { locale?: Locale }) {
  return (
    <ul className="divide-y divide-line">
      {ITEMS_BY_LOCALE[locale].map((it) => (
        <li key={it.name} className="flex items-center gap-3 py-2">
          <span className="size-10 rounded-lg bg-accent-soft" aria-hidden="true" />
          <span className="flex-1 text-sm font-semibold">{it.name}</span>
          <span className="text-sm text-ink-muted tabular-nums">{it.price}</span>
        </li>
      ))}
    </ul>
  );
}

/** 스피너: 모양 없이 도는 원 + '불러오는 중…' 글, role="status"로 알림. 움직임 줄이기면 회전 멈춤. */
export function Spinner({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const [state, start] = useLoad(2000);
  const loading = state === "loading";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={secondaryBtn} onClick={start} disabled={loading}>
        {x.refresh}
      </button>
      <div className="mt-3 min-h-40" aria-busy={loading}>
        {loading ? (
          <div className="grid h-40 place-items-center">
            <div className="flex flex-col items-center gap-3">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-9 animate-spin text-accent motion-reduce:animate-none">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="3" />
                <path d="M12 2a10 10 0 0 1 10 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <span className="text-sm text-ink-muted">{x.loading}</span>
            </div>
          </div>
        ) : (
          <List locale={locale} />
        )}
      </div>
      <p role="status" className="sr-only">
        {loading ? x.spinLoading : state === "done" ? x.spinDone : ""}
      </p>
    </div>
  );
}

/** 스켈레톤: 실제 목록과 같은 배치의 회색 틀. 장식이라 aria-hidden, 알림은 role="status". */
export function Skeleton({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const [state, start] = useLoad(2000);
  const loading = state === "loading";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={secondaryBtn} onClick={start} disabled={loading}>
        {x.reload}
      </button>
      <div className="mt-3 min-h-40" aria-busy={loading}>
        {loading ? (
          <ul className="divide-y divide-line" aria-hidden="true">
            {ITEMS.map((it) => (
              <li key={it.name} className="flex items-center gap-3 py-2">
                <span className="size-10 animate-pulse rounded-lg bg-plate motion-reduce:animate-none" />
                <span className="h-3.5 flex-1 animate-pulse rounded bg-plate motion-reduce:animate-none" />
                <span className="h-3.5 w-16 animate-pulse rounded bg-plate motion-reduce:animate-none" />
              </li>
            ))}
          </ul>
        ) : (
          <List locale={locale} />
        )}
      </div>
      <p role="status" className="sr-only">
        {loading ? x.skelLoading : state === "done" ? x.skelDone : ""}
      </p>
      <p className="mt-2 text-xs text-ink-muted">{x.skelNote}</p>
    </div>
  );
}

const PROGRESS_TEXT = {
  ko: {
    upload: "사진 3장 올리기",
    cancel: "취소",
    label: "사진 업로드",
    idle: "대기",
    left: (pct: number, sec: number) => `${pct}% · 남은 시간 약 ${sec}초`,
    done: "업로드 완료",
  },
  en: {
    upload: "Upload 3 photos",
    cancel: "Cancel",
    label: "Photo upload",
    idle: "Waiting",
    left: (pct: number, sec: number) => `${pct}% · About ${sec}s left`,
    done: "Upload complete",
  },
};

/** 진행 막대: <progress>로 몇 % 됐는지 채우고 글로도 보여 준다. 취소 가능, 끝나면 role="status"로 알림. */
export function ProgressBar({ locale = "ko" }: { locale?: Locale }) {
  const tx = PROGRESS_TEXT[locale];
  const id = useId();
  const [pct, setPct] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(timer.current), []);
  const running = pct !== null && pct < 100;

  const start = () => {
    clearInterval(timer.current);
    setPct(0);
    timer.current = setInterval(
      () =>
        setPct((p) => {
          const next = Math.min(100, (p ?? 0) + 5);
          if (next >= 100) clearInterval(timer.current);
          return next;
        }),
      150,
    );
  };
  const cancel = () => {
    clearInterval(timer.current);
    setPct(null);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex gap-2">
        <button type="button" className={secondaryBtn} onClick={start} disabled={running}>
          {tx.upload}
        </button>
        {running && (
          <button type="button" className={secondaryBtn} onClick={cancel}>
            {tx.cancel}
          </button>
        )}
      </div>
      <div className="mt-4">
        <div className="flex justify-between text-sm">
          <label htmlFor={id} className="font-bold">
            {tx.label}
          </label>
          <span className="text-ink-muted tabular-nums">
            {pct === null ? tx.idle : tx.left(pct, Math.ceil(((100 - pct) / 5) * 0.15))}
          </span>
        </div>
        <progress
          id={id}
          max={100}
          value={pct ?? 0}
          className="mt-2 h-3 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-accent [&::-webkit-progress-bar]:bg-plate [&::-webkit-progress-value]:bg-accent"
        />
      </div>
      <p role="status" className="mt-2 text-xs text-ink-muted">
        {pct === 100 ? tx.done : ""}
      </p>
    </div>
  );
}
