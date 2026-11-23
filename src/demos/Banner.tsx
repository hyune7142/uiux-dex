"use client";

import { useState } from "react";
import { panel, secondaryBtn } from "./ui";

export default function Banner() {
  const [online, setOnline] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const show = !online && !dismissed;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      {/* 알림 영역은 늘 있고 내용만 바뀐다 — 화면 낭독기가 놓치지 않게 */}
      <div role="status">
        {show && (
          <div className="flex items-start gap-3 rounded-xl border-l-4 border-accent bg-accent-soft px-3 py-3 text-sm">
            <p className="flex-1 font-semibold">오프라인이에요. 연결되면 자동으로 저장돼요.</p>
            <button
              type="button"
              onClick={() => setOnline(true)}
              className="shrink-0 font-bold text-accent underline underline-offset-4"
            >
              다시 시도
            </button>
            <button type="button" aria-label="안내 닫기" onClick={() => setDismissed(true)} className="shrink-0 font-bold">
              ✕
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 font-semibold">메모 편집 화면</p>
      <p className="mt-1 text-sm text-ink-muted">
        {online ? "연결됨 — 배너가 사라졌어요" : dismissed ? "배너를 닫았어요 (상태는 여전히 오프라인)" : "배너는 저절로 사라지지 않아요"}
      </p>
      <button
        type="button"
        onClick={() => {
          setOnline(false);
          setDismissed(false);
        }}
        className={`${secondaryBtn} mt-3`}
      >
        연결 끊기
      </button>
    </div>
  );
}
