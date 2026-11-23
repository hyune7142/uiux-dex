"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { secondaryBtn } from "./ui";

// 등장 효과 4종(페이드 업·페이드 인·슬라이드 업·스태거)이 함께 쓰는 놀이터. 차이는 설정에만 있다.
type Kind = "fade-up" | "fade-in" | "slide-up" | "stagger";
type Slider = { label: string; min: number; max: number; step: number; init: number; unit: string };

const EASE_OUT = "cubic-bezier(0.2, 0, 0, 1)";
const DURATIONS = [200, 400, 800];

const CONFIG: Record<
  Kind,
  {
    slider?: Slider;
    frames: (value: number, reduced: boolean) => Keyframe[];
    gap: (value: number, reduced: boolean) => number;
    count: number;
    reducedNote: string;
  }
> = {
  "fade-up": {
    slider: { label: "이동 거리", min: 0, max: 48, step: 4, init: 16, unit: "px" },
    frames: (v, r) => [{ opacity: 0, transform: `translateY(${r ? 0 : v}px)` }, { opacity: 1, transform: "none" }],
    gap: () => 80,
    count: 3,
    reducedNote: "움직임 줄이기 설정이 켜져 있어 이동 없이 투명도만 바뀌어요.",
  },
  "fade-in": {
    frames: () => [{ opacity: 0 }, { opacity: 1 }],
    gap: () => 80,
    count: 3,
    reducedNote: "움직임 줄이기 설정에서도 이동이 없는 페이드 인은 그대로 보여 줘요.",
  },
  "slide-up": {
    frames: (_, r) => (r ? [{ transform: "none" }, { transform: "none" }] : [{ transform: "translateY(110%)" }, { transform: "none" }]),
    gap: () => 0,
    count: 1,
    reducedNote: "움직임 줄이기 설정이 켜져 있어 이동 없이 바로 나타나요.",
  },
  stagger: {
    slider: { label: "간격", min: 0, max: 200, step: 20, init: 80, unit: "ms" },
    frames: (_, r) => [{ opacity: 0, transform: `translateY(${r ? 0 : 12}px)` }, { opacity: 1, transform: "none" }],
    gap: (v, r) => (r ? 0 : v),
    count: 6,
    reducedNote: "움직임 줄이기 설정이 켜져 있어 시차와 이동 없이 함께 나타나요.",
  },
};

function Enter({ kind }: { kind: Kind }) {
  const id = useId();
  const c = CONFIG[kind];
  const [value, setValue] = useState(c.slider?.init ?? 0);
  const [duration, setDuration] = useState(400);
  const reduced = useReducedMotion();
  const list = useRef<HTMLUListElement>(null);

  const play = (v = value, ms = duration) =>
    list.current?.querySelectorAll("li").forEach((el, i) =>
      el.animate(c.frames(v, reduced), { duration: ms, delay: i * c.gap(v, reduced), easing: EASE_OUT, fill: "backwards" }),
    );

  // 처음 열 때(그리고 움직임 설정이 확인되면) 한 번 보여 준다
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => play(), [reduced]);

  const s = c.slider;
  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        {s && (
          <div>
            <label htmlFor={`${id}-v`} className="block text-sm font-bold text-ink-muted">
              {s.label}{" "}
              <output htmlFor={`${id}-v`} className="text-ink tabular-nums">
                {value}
                {s.unit}
              </output>
            </label>
            <input
              id={`${id}-v`}
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
              onPointerUp={() => play()}
              onKeyUp={() => play()}
              className="mt-2 w-40 accent-[var(--accent)]"
            />
          </div>
        )}
        <div>
          <label htmlFor={`${id}-t`} className="block text-sm font-bold text-ink-muted">
            시간
          </label>
          <select
            id={`${id}-t`}
            value={duration}
            onChange={(e) => {
              setDuration(Number(e.target.value));
              play(value, Number(e.target.value));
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
      {reduced && <p className="mt-3 text-sm text-ink-muted">{c.reducedNote}</p>}
      {kind === "slide-up" ? (
        // 감싼 영역이 넘치는 부분을 잘라 '아래에서 밀려 올라오는' 모양이 된다
        <div className="mt-4 flex h-44 items-end overflow-hidden rounded-xl bg-surface">
          <ul ref={list} className="w-full" aria-label="등장 예시 패널">
            <li className="mx-3 rounded-t-xl border border-b-0 border-line bg-plate px-4 pt-3 pb-6">
              <div className="mx-auto h-1.5 w-10 rounded-full bg-line" />
              <p className="mt-3 font-semibold">하단 패널</p>
            </li>
          </ul>
        </div>
      ) : (
        <ul ref={list} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="등장 예시 카드">
          {Array.from({ length: c.count }, (_, i) => (
            <li key={i} className="rounded-xl bg-surface p-4">
              <div className="h-12 rounded-lg bg-plate" />
              <p className="mt-3 font-semibold">카드 {i + 1}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export const FadeUp = () => <Enter kind="fade-up" />;
export const FadeIn = () => <Enter kind="fade-in" />;
export const SlideUp = () => <Enter kind="slide-up" />;
export const Stagger = () => <Enter kind="stagger" />;
