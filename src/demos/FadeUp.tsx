"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { secondaryBtn } from "./ui";

const DURATIONS = [200, 400, 800];
const EASE_OUT = "cubic-bezier(0.2, 0, 0, 1)";

export default function FadeUp() {
  const id = useId();
  const [distance, setDistance] = useState(16);
  const [duration, setDuration] = useState(400);
  const reduced = useReducedMotion();
  const list = useRef<HTMLUListElement>(null);

  const play = (d = distance, ms = duration) => {
    list.current?.querySelectorAll("li").forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: `translateY(${reduced ? 0 : d}px)` },
          { opacity: 1, transform: "none" },
        ],
        { duration: ms, delay: i * 80, easing: EASE_OUT, fill: "backwards" },
      ),
    );
  };

  // 처음 열 때(그리고 움직임 설정이 확인되면) 한 번 보여 준다
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => play(), [reduced]);

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div>
          <label htmlFor={`${id}-d`} className="block text-sm font-bold text-ink-muted">
            이동 거리 <output htmlFor={`${id}-d`} className="text-ink tabular-nums">{distance}px</output>
          </label>
          <input
            id={`${id}-d`}
            type="range"
            min={0}
            max={48}
            step={4}
            value={distance}
            onChange={(e) => setDistance(Number(e.target.value))}
            onPointerUp={() => play()}
            onKeyUp={() => play()}
            className="mt-2 w-40 accent-[var(--accent)]"
          />
        </div>
        <div>
          <label htmlFor={`${id}-t`} className="block text-sm font-bold text-ink-muted">
            시간
          </label>
          <select
            id={`${id}-t`}
            value={duration}
            onChange={(e) => {
              setDuration(Number(e.target.value));
              play(distance, Number(e.target.value));
            }}
            className="mt-2 h-10 rounded-xl border border-line bg-surface px-3 text-sm font-semibold"
          >
            {DURATIONS.map((ms) => (
              <option key={ms} value={ms}>
                {ms}ms
              </option>
            ))}
          </select>
        </div>
        <button type="button" onClick={() => play()} className={secondaryBtn}>
          다시 재생
        </button>
      </div>
      {reduced && (
        <p className="mt-3 text-sm text-ink-muted">움직임 줄이기 설정이 켜져 있어 이동 없이 투명도만 바뀌어요.</p>
      )}
      <ul ref={list} className="mt-4 grid gap-3 sm:grid-cols-3" aria-label="등장 예시 카드">
        {["첫 번째 카드", "두 번째 카드", "세 번째 카드"].map((label) => (
          <li key={label} className="rounded-xl bg-surface p-4">
            <div className="h-16 rounded-lg bg-plate" />
            <p className="mt-3 font-semibold">{label}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
