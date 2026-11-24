"use client";

import { useId, useRef, useState } from "react";
import { panel, primaryBtn } from "./ui";

const ITEMS = ["토글", "토스트", "툴팁", "탭", "텍스트 필드", "모달", "바텀시트", "드롭다운", "콤보박스", "캐러셀"];

/** 검색창: <search> 영역(검색 랜드마크) 안의 type="search" 입력 + 지우기 + 제출. 결과 수는 상태 알림으로 읽힌다. */
export default function SearchField() {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [done, setDone] = useState<string | null>(null);
  const word = done?.trim() ?? "";
  const results = word ? ITEMS.filter((t) => t.includes(word)) : [];
  const clear = () => {
    setQ("");
    setDone(null);
    input.current?.focus();
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <search>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(q);
          }}
          className="flex gap-2"
        >
          <div className="relative flex-1">
            <label htmlFor={`${id}-q`} className="sr-only">
              용어 검색
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5 14 14" />
            </svg>
            <input
              ref={input}
              id={`${id}-q`}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                // 글이 있으면 Esc는 검색어만 지운다(상세 창은 닫지 않게)
                if (e.key === "Escape" && q) {
                  e.preventDefault();
                  e.stopPropagation();
                  clear();
                }
              }}
              placeholder="예: 토"
              enterKeyHint="search"
              autoComplete="off"
              className="h-10 w-full rounded-xl border border-line bg-surface pr-10 pl-9 text-sm [&::-webkit-search-cancel-button]:appearance-none"
            />
            {q && (
              <button
                type="button"
                onClick={clear}
                aria-label="검색어 지우기"
                className="absolute top-1 right-1 grid size-8 place-items-center rounded-lg text-ink-muted hover:bg-plate"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>
            )}
          </div>
          <button type="submit" className={primaryBtn}>
            검색
          </button>
        </form>
      </search>
      <p role="status" className="mt-3 text-sm text-ink-muted">
        {done === null
          ? "검색어를 넣고 Enter나 검색 버튼을 누르세요."
          : !word
            ? "검색어를 넣어 주세요."
            : results.length
              ? `‘${word}’ 결과 ${results.length}개`
              : `‘${word}’ 결과가 없어요. 다른 낱말로 찾아보세요.`}
      </p>
      {results.length > 0 && (
        <ul aria-label="검색 결과" className="mt-2 divide-y divide-line">
          {results.map((r) => (
            <li key={r} className="py-2 text-sm font-semibold">
              {r}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
