"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { secondaryBtn } from "./ui";

// 모션 항목 공용 놀이터. 선택 상자로 확연히 다른 단계를 고르면 그 값으로 바로 한 번 재생한다(장면 하나, 넓게).
// 새 모션 항목은 CONFIG에 설정만 추가해 재사용한다.

type Kind =
  | "fade-up"
  | "fade-in"
  | "slide-up"
  | "stagger"
  | "ease-in"
  | "ease-out"
  | "marquee"
  | "count-up"
  | "typing-effect";
// 무대 모양: 카드 3·6개 / 하단 패널 / 공이 가로지르는 길 / 흐르는 띠 / 숫자 / 써지는 글
type Shape = "cards" | "panel" | "track" | "marquee" | "count" | "typing";
type Opt = { value: number | string; label: string };
type Control = {
  key: "duration" | "distance" | "gap" | "easing";
  label: string;
  options: Opt[];
  /** 무대 제목 옆에 값을 보여 주는 방식(없으면 기본) */
  fmt?: (v: Values) => string;
};
type Values = {
  duration: number;
  distance: number;
  gap: number;
  easing: string;
};

const DURATION: Control = {
  key: "duration",
  label: "속도",
  options: [
    { value: 150, label: "아주 빠르게 150ms" },
    { value: 300, label: "빠르게 300ms" },
    { value: 600, label: "보통 600ms" },
    { value: 1200, label: "느리게 1200ms" },
    { value: 2400, label: "아주 느리게 2400ms" },
  ],
};
const EASING: Control = {
  key: "easing",
  label: "이징",
  options: [
    { value: "linear", label: "linear (일정하게)" },
    { value: "ease-in", label: "ease-in (천천히 시작)" },
    { value: "ease-out", label: "ease-out (천천히 멈춤)" },
    { value: "ease-in-out", label: "ease-in-out (양 끝 천천히)" },
  ],
};
const DISTANCE: Control = {
  key: "distance",
  label: "이동 거리",
  options: [8, 24, 64].map((v) => ({ value: v, label: `${v}px` })),
};
const GAP: Control = {
  key: "gap",
  label: "간격",
  options: [0, 60, 150, 400].map((v) => ({
    value: v,
    label: v ? `${v}ms` : "0ms (동시에)",
  })),
};

// 흐르는 띠 한 바퀴 시간 — 등장 효과보다 훨씬 길어 따로 둔다
const LOOP: Control = {
  key: "duration",
  label: "한 바퀴 시간",
  options: [
    { value: 4000, label: "빠르게 4초" },
    { value: 8000, label: "보통 8초" },
    { value: 16000, label: "느리게 16초" },
  ],
  fmt: (v) => `한 바퀴 ${v.duration / 1000}초`,
};
// 글자 하나가 써지는 간격
const PER_CHAR: Control = {
  key: "gap",
  label: "글자 간격",
  options: [30, 60, 150, 400].map((v) => ({
    value: v,
    label: `글자당 ${v}ms`,
  })),
  fmt: (v) => `글자당 ${v.gap}ms`,
};

const TYPED = "디자이너를 위한 용어 사전";
const COUNT_TO = 12480;
const won = new Intl.NumberFormat("ko-KR");
const MARQUEE_WORDS = [
  "토글",
  "모달",
  "바텀시트",
  "툴팁",
  "캐러셀",
  "스켈레톤",
];

// 처음 값의 바탕: 실무에서 흔한 값
const BASE: Values = {
  duration: 300,
  distance: 24,
  gap: 60,
  easing: "ease-out",
};

const CONFIG: Record<
  Kind,
  {
    controls: Control[];
    initial: Values;
    count: number;
    frames: (v: Values) => Keyframe[];
    gap: (v: Values) => number;
    shape?: Shape;
    iterations?: number;
    /** 재생 시간·곡선을 값에서 따로 계산할 때(타이핑: 글자 수 × 글자 간격) */
    timing?: (v: Values) => { duration: number; easing: string };
    /** 글자·숫자 효과: 진행률(0→1, 곡선 적용)에 맞는 글 */
    render?: (p: number) => string;
  }
> = {
  "fade-up": {
    controls: [DURATION, DISTANCE, EASING],
    initial: { ...BASE, duration: 1200, distance: 64 },
    count: 3,
    frames: (v) => [
      { opacity: 0, transform: `translateY(${v.distance}px)` },
      { opacity: 1, transform: "none" },
    ],
    gap: () => 0,
  },
  "fade-in": {
    controls: [DURATION, EASING],
    initial: { ...BASE, duration: 1200 },
    count: 3,
    frames: () => [{ opacity: 0 }, { opacity: 1 }],
    gap: () => 0,
  },
  "slide-up": {
    shape: "panel",
    controls: [DURATION, EASING],
    initial: { ...BASE, duration: 1200 },
    count: 1,
    frames: () => [{ transform: "translateY(110%)" }, { transform: "none" }],
    gap: () => 0,
  },
  stagger: {
    controls: [GAP, DURATION],
    initial: { ...BASE, gap: 400 },
    count: 6,
    frames: () => [
      { opacity: 0, transform: "translateY(16px)" },
      { opacity: 1, transform: "none" },
    ],
    gap: (v) => v.gap,
  },
  "ease-in": {
    shape: "track",
    controls: [EASING, DURATION],
    initial: { ...BASE, duration: 1200, easing: "ease-in" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
  },
  "ease-out": {
    shape: "track",
    controls: [EASING, DURATION],
    initial: { ...BASE, duration: 1200, easing: "ease-out" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
  },
  marquee: {
    shape: "marquee",
    controls: [LOOP],
    initial: { ...BASE, duration: 4000, easing: "linear" },
    count: 1,
    iterations: Infinity,
    // 같은 목록 두 벌을 이어 붙여 절반만큼 옮기면 이음매가 없다
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(-50%)" },
    ],
    gap: () => 0,
  },
  "count-up": {
    shape: "count",
    controls: [DURATION, EASING],
    initial: { ...BASE, duration: 2400 },
    count: 1,
    frames: () => [{ opacity: 1 }, { opacity: 1 }],
    gap: () => 0,
    render: (p) => won.format(Math.round(COUNT_TO * p)),
  },
  "typing-effect": {
    shape: "typing",
    controls: [PER_CHAR],
    initial: { ...BASE, gap: 150 },
    count: 1,
    frames: () => [{ opacity: 1 }, { opacity: 1 }],
    gap: () => 0,
    timing: (v) => ({ duration: [...TYPED].length * v.gap, easing: "linear" }),
    render: (p) =>
      [...TYPED].slice(0, Math.floor([...TYPED].length * p)).join(""),
  },
};

const timingOf = (kind: Kind, v: Values) =>
  CONFIG[kind].timing?.(v) ?? { duration: v.duration, easing: v.easing };

// 이징 곡선의 조절점(CSS 키워드 정의값) — 길 무대 아래에 곡선 모양을 함께 그린다
const BEZIER: Record<string, [number, number, number, number]> = {
  linear: [0, 0, 1, 1],
  "ease-in": [0.42, 0, 1, 1],
  "ease-out": [0, 0, 0.58, 1],
  "ease-in-out": [0.42, 0, 0.58, 1],
};

const describe = (kind: Kind, v: Values) =>
  CONFIG[kind].controls
    .map((c) =>
      c.fmt
        ? c.fmt(v)
        : c.key === "easing"
          ? v.easing
          : c.key === "distance"
            ? `${v.distance}px`
            : c.key === "gap"
              ? `간격 ${v.gap}ms`
              : `${v.duration}ms`,
    )
    .join(" · ");

function Stage({
  kind,
  values,
  easing,
  listRef,
}: {
  kind: Kind;
  values: string;
  easing: string;
  listRef: (el: HTMLUListElement | null) => void;
}) {
  const c = CONFIG[kind];
  const shape = c.shape ?? "cards";
  const [x1, y1, x2, y2] = BEZIER[easing] ?? BEZIER.linear;
  return (
    <figure data-stage className="min-w-0">
      <figcaption className="text-sm font-medium text-ink-muted tabular-nums">
        {values}
      </figcaption>
      {shape === "panel" ? (
        // 감싼 영역이 넘치는 부분을 잘라 '아래에서 밀려 올라오는' 모양이 된다
        <div className="mt-2 flex h-40 items-end overflow-hidden rounded-xl bg-surface">
          <ul ref={listRef} className="w-full">
            <li className="mx-3 rounded-t-xl border border-b-0 border-line bg-plate px-4 pt-3 pb-6">
              <div className="mx-auto h-1.5 w-10 rounded-full bg-line" />
              <p className="mt-3 font-semibold">하단 패널</p>
            </li>
          </ul>
        </div>
      ) : shape === "track" ? (
        // 공이 같은 거리를 같은 시간에 가로지른다 — 곡선에 따라 빨라지고 느려지는 곳만 다르다
        <div className="mt-2 rounded-xl bg-surface p-3">
          <ul ref={listRef} className="relative h-7 rounded-full bg-plate">
            <li className="h-7">
              <div className="size-7 rounded-full bg-accent" />
            </li>
          </ul>
          <svg
            aria-hidden="true"
            viewBox="-4 -4 108 108"
            className="mx-auto mt-3 h-20 w-20 text-ink-muted"
          >
            <rect
              x="0"
              y="0"
              width="100"
              height="100"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
            />
            <path
              d={`M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`}
              fill="none"
              className="stroke-accent"
              strokeWidth="4"
            />
          </svg>
          <p className="text-center text-xs text-ink-muted">
            가로: 시간 · 세로: 진행
          </p>
        </div>
      ) : shape === "marquee" ? (
        <div className="mt-2 overflow-hidden rounded-xl bg-surface py-4">
          <ul ref={listRef}>
            <li className="flex w-max">
              {/* 두 번째 벌은 이음매를 없애려는 복사본이라 읽히지 않게 */}
              {[0, 1].map((copy) => (
                <span
                  key={copy}
                  aria-hidden={copy === 1 || undefined}
                  className="flex shrink-0"
                >
                  {MARQUEE_WORDS.map((w) => (
                    <span
                      key={w}
                      className="mr-3 rounded-full bg-plate px-3 py-1 text-sm font-semibold whitespace-nowrap"
                    >
                      {w}
                    </span>
                  ))}
                </span>
              ))}
            </li>
          </ul>
        </div>
      ) : shape === "count" ? (
        <div className="mt-2 rounded-xl bg-surface p-4">
          <ul ref={listRef}>
            <li>
              <p className="text-sm text-ink-muted">누적 이용자</p>
              {/* 바뀌는 숫자는 숨기고, 화면 낭독기에는 최종 숫자만 */}
              <p className="text-3xl font-bold tabular-nums" aria-hidden="true">
                <span data-text>{won.format(COUNT_TO)}</span>명
              </p>
              <p className="sr-only">{won.format(COUNT_TO)}명</p>
            </li>
          </ul>
        </div>
      ) : shape === "typing" ? (
        <div className="mt-2 rounded-xl bg-surface p-4">
          <ul ref={listRef}>
            <li className="min-h-8 text-xl font-bold">
              <span aria-hidden="true">
                <span data-text>{TYPED}</span>
                <span className="ml-0.5 inline-block h-6 w-0.5 translate-y-1 bg-accent" />
              </span>
              <span className="sr-only">{TYPED}</span>
            </li>
          </ul>
        </div>
      ) : (
        // 이동하는 카드가 옆 무대로 넘치지 않게 무대마다 잘라 낸다
        <div className="mt-2 overflow-hidden rounded-xl">
          <ul ref={listRef} className="grid grid-cols-3 gap-2">
            {Array.from({ length: c.count }, (_, i) => (
              <li key={i} className="rounded-xl bg-surface p-3">
                <div className="h-8 rounded-lg bg-plate" />
                <p className="mt-2 text-sm font-semibold">카드 {i + 1}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}

function Enter({ kind }: { kind: Kind }) {
  const id = useId();
  const c = CONFIG[kind];
  const [v, setV] = useState<Values>(c.initial);
  const reduced = useReducedMotion();
  const mine = useRef<HTMLUListElement | null>(null);

  const [paused, setPaused] = useState(false);
  const looping = c.iterations === Infinity;

  const run = (list: HTMLUListElement | null, val: Values) =>
    list?.querySelectorAll("li").forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      const anim = el.animate(c.frames(val), {
        ...timingOf(kind, val),
        delay: i * c.gap(val),
        iterations: c.iterations ?? 1,
        fill: "backwards",
      });
      const render = c.render;
      const text = el.querySelector("[data-text]");
      if (!render || !text) return;
      // 글자·숫자 효과: 애니메이션의 진행률(곡선 적용)을 매 프레임 읽어 글을 바꾼다. 끝나거나 취소되면 완성된 글.
      const tick = () => {
        const p = anim.effect?.getComputedTiming().progress;
        text.textContent = render(p ?? 1);
        if (anim.playState === "running") requestAnimationFrame(tick);
      };
      tick();
    });
  // 사용자가 누른 재생은 움직임 줄이기 설정이어도 보여 준다.
  const play = (val = v) => run(mine.current, val);
  // 사용자가 누른 재생: 멈춤 상태도 풀어 준다
  const replay = (val = v) => {
    play(val);
    setPaused(false);
  };
  // 계속 흐르는 효과는 멈춤 수단이 있어야 한다(WCAG 2.2.2)
  const togglePause = () => {
    const anims = [mine.current].flatMap((l) =>
      l
        ? [...l.querySelectorAll("li")].flatMap((li) => li.getAnimations())
        : [],
    );
    if (!anims.length) return replay();
    anims.forEach((a) => (paused ? a.play() : a.pause()));
    setPaused(!paused);
  };

  // 처음 열 때 한 번 — 움직임 줄이기 설정이면 자동 재생하지 않는다
  useEffect(() => {
    if (!reduced) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <div>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
        {c.controls.map((ctl) => (
          <div key={ctl.key}>
            <label
              htmlFor={`${id}-${ctl.key}`}
              className="block text-sm font-bold text-ink-muted"
            >
              {ctl.label}
            </label>
            <select
              id={`${id}-${ctl.key}`}
              value={String(v[ctl.key])}
              onChange={(e) => {
                const raw = e.target.value;
                const next = {
                  ...v,
                  [ctl.key]: ctl.key === "easing" ? raw : Number(raw),
                } as Values;
                setV(next);
                replay(next); // 고르는 즉시 한 번 재생
              }}
              className="mt-1 h-10 rounded-xl border border-line bg-surface px-3 text-sm font-semibold"
            >
              {ctl.options.map((o) => (
                <option key={o.value} value={String(o.value)}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
        <button type="button" onClick={() => replay()} className={secondaryBtn}>
          다시 재생
        </button>
        {looping && (
          <button type="button" onClick={togglePause} className={secondaryBtn}>
            {paused ? "계속 흐르게" : "멈춤"}
          </button>
        )}
      </div>
      {reduced && (
        <p className="mt-3 text-sm text-ink-muted">
          움직임 줄이기 설정이 켜져 있어 자동으로 재생하지 않아요. 선택하거나
          ‘다시 재생’을 누를 때만 보여 드려요.
        </p>
      )}
      <div className="mt-4">
        <Stage
          kind={kind}
          values={describe(kind, v)}
          easing={v.easing}
          listRef={(el) => void (mine.current = el)}
        />
      </div>
    </div>
  );
}

export const FadeUp = () => <Enter kind="fade-up" />;
export const FadeIn = () => <Enter kind="fade-in" />;
export const SlideUp = () => <Enter kind="slide-up" />;
export const Stagger = () => <Enter kind="stagger" />;
export const EaseIn = () => <Enter kind="ease-in" />;
export const EaseOut = () => <Enter kind="ease-out" />;
export const Marquee = () => <Enter kind="marquee" />;
export const CountUp = () => <Enter kind="count-up" />;
export const TypingEffect = () => <Enter kind="typing-effect" />;
