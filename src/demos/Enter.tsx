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
  | "typing-effect"
  | "fade-out"
  | "crossfade"
  | "spring"
  | "bounce"
  | "scramble-text"
  | "shared-element-transition"
  | "parallax"
  | "scroll-driven-animation";
// 무대 모양: 카드 3·6개 / 하단 패널 / 공이 가로지르는 길 / 흐르는 띠 / 숫자 / 써지는 글
// / 겹친 두 화면 / 떨어지는 공 / 뒤섞이는 글 / 목록→상세 / 스크롤 상자(패럴랙스·스크롤 연동)
type Shape =
  | "cards"
  | "panel"
  | "track"
  | "marquee"
  | "count"
  | "typing"
  | "stack"
  | "drop"
  | "scramble"
  | "shared"
  | "parallax"
  | "scroll";
type Opt = { value: number | string; label: string };
type Control = {
  key: "duration" | "distance" | "gap" | "easing" | "bounce" | "rate";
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
  /** 스프링·바운스의 튕김 정도 */
  bounce: "none" | "soft" | "strong";
  /** 패럴랙스 배경이 글에 비해 움직이는 빠르기(1 = 같이) */
  rate: number;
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

// 튕김 정도 — 차이가 확연한 세 단계
const BOUNCE_LABEL = { none: "없음", soft: "약하게", strong: "세게" } as const;
const BOUNCE: Control = {
  key: "bounce",
  label: "튕김 정도",
  options: (["none", "soft", "strong"] as const).map((b) => ({
    value: b,
    label: BOUNCE_LABEL[b],
  })),
};
// 크로스페이드: 새 화면이 언제 나타나기 시작하나(이전 화면 사라지는 시간에 대한 비율)
const OVERLAP: Control = {
  key: "gap",
  label: "새 화면 시작",
  options: [
    { value: 0, label: "동시에 (크로스페이드)" },
    { value: 0.5, label: "반쯤 사라졌을 때" },
    { value: 1, label: "다 사라진 뒤 (페이드 스루)" },
  ],
  fmt: (v) =>
    v.gap === 0 ? "동시에" : v.gap === 1 ? "다 사라진 뒤" : "반쯤 겹쳐",
};
const RATE: Control = {
  key: "rate",
  label: "배경 속도",
  options: [
    { value: 1, label: "글과 같이 (패럴랙스 없음)" },
    { value: 0.5, label: "절반 속도" },
    { value: 0.15, label: "거의 멈춤" },
  ],
  fmt: (v) => (v.rate === 1 ? "배경 = 글 속도" : `배경 ${v.rate * 100}% 속도`),
};

// 스프링: 감쇠 진동(감쇠비가 작을수록 목표를 지나쳤다 되돌아오는 폭이 크다). 1이면 넘치지 않고 멈춘다.
const SPRING_ZETA = { none: 1, soft: 0.45, strong: 0.2 };
const springAt = (zeta: number) => (t: number) => {
  if (t >= 1) return 1;
  const w = zeta >= 1 ? 9 : zeta > 0.3 ? 11 : 20;
  if (zeta >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const wd = w * Math.sqrt(1 - zeta * zeta);
  return (
    1 -
    Math.exp(-zeta * w * t) *
      (Math.cos(wd * t) + ((zeta * w) / wd) * Math.sin(wd * t))
  );
};
// 바운스: 떨어져 바닥(목표)에 닿은 뒤 튀어 오르기를 되풀이한다. 목표를 넘지 않는다. e = 반발 계수.
const BOUNCE_E = { none: 0, soft: 0.3, strong: 0.55 };
const bounceAt = (e: number) => {
  const hops: number[] = [];
  for (let k = 1; e > 0 && e ** k >= 0.05; k++) hops.push(e ** k);
  const total = 1 + hops.reduce((s, h) => s + 2 * h, 0);
  return (t: number) => {
    let s = Math.min(1, t) * total;
    if (s < 1) return s * s;
    s -= 1;
    for (const h of hops) {
      if (s < 2 * h) {
        const u = (s - h) / h;
        return 1 - h * h * (1 - u * u);
      }
      s -= 2 * h;
    }
    return 1;
  };
};
const sample = (f: (t: number) => number, n = 60) =>
  Array.from({ length: n + 1 }, (_, i) => +f(i / n).toFixed(3));
// WAAPI·CSS의 linear() 이징 — 미리 계산한 점을 직선으로 잇는다(스프링·바운스를 CSS 하나로 표현)
const toLinear = (pts: number[]) => `linear(${pts.join(", ")})`;

const SCRAMBLED = "DESIGN 용어 사전";
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=?/<>";
const randomGlyph = (ch: string) => {
  if (ch === " ") return " ";
  // 한글 자리는 아무 한글 음절로, 그 밖은 영문·기호로 — 글 폭이 크게 흔들리지 않게
  if (/[가-힣]/.test(ch))
    return String.fromCharCode(0xac00 + Math.floor(Math.random() * 11172));
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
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
  bounce: "soft",
  rate: 0.5,
};

const CONFIG: Record<
  Kind,
  {
    controls: Control[];
    initial: Values;
    count: number;
    /** i: 무대 안 몇 번째 요소(크로스페이드처럼 요소마다 다를 때) */
    frames: (v: Values, i: number) => Keyframe[];
    gap: (v: Values) => number;
    shape?: Shape;
    iterations?: number;
    /** 끝난 뒤 상태(페이드 아웃은 사라진 채로 남는다) */
    fill?: FillMode;
    /** 곡선 그림용 점(스프링·바운스 — linear()의 점과 같다) */
    curve?: (v: Values) => number[];
    /** 기본(목록 li마다 같은 효과) 대신 직접 재생: 공유 요소·스크롤 연동 */
    custom?: (list: HTMLUListElement, v: Values) => void;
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
  "fade-out": {
    controls: [DURATION, EASING],
    // 퇴장은 점점 빨라지며 빠지는 곡선이 자연스럽다
    initial: { ...BASE, duration: 1200, easing: "ease-in" },
    count: 3,
    frames: () => [{ opacity: 1 }, { opacity: 0 }],
    gap: () => 0,
    fill: "forwards",
  },
  crossfade: {
    shape: "stack",
    controls: [OVERLAP, DURATION],
    initial: { ...BASE, duration: 1200, gap: 0, easing: "linear" },
    count: 2,
    // 0: 이전 화면(사라짐) · 1: 새 화면(나타남) — 같은 자리에 겹쳐 있다
    frames: (_, i) =>
      i === 0 ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 1 }],
    gap: (v) => v.gap * v.duration,
  },
  spring: {
    shape: "track",
    controls: [BOUNCE, DURATION],
    initial: { ...BASE, duration: 1200, bounce: "soft" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(55%)" },
    ],
    gap: () => 0,
    curve: (v) => sample(springAt(SPRING_ZETA[v.bounce])),
    timing: (v) => ({
      duration: v.duration,
      easing: toLinear(sample(springAt(SPRING_ZETA[v.bounce]))),
    }),
  },
  bounce: {
    shape: "drop",
    controls: [BOUNCE, DURATION],
    initial: { ...BASE, duration: 1200, bounce: "strong" },
    count: 1,
    frames: () => [
      { transform: "translateY(0)" },
      { transform: "translateY(124px)" },
    ],
    gap: () => 0,
    curve: (v) => sample(bounceAt(BOUNCE_E[v.bounce])),
    timing: (v) => ({
      duration: v.duration,
      easing: toLinear(sample(bounceAt(BOUNCE_E[v.bounce]))),
    }),
  },
  "scramble-text": {
    shape: "scramble",
    controls: [DURATION],
    initial: { ...BASE, duration: 1200, easing: "linear" },
    count: 1,
    frames: () => [{ opacity: 1 }, { opacity: 1 }],
    gap: () => 0,
    // 앞에서부터 진행률만큼 제 글자로 확정되고, 나머지 자리는 매 프레임 아무 글자로 바뀐다
    render: (p) => {
      const chars = [...SCRAMBLED];
      const done = Math.floor(chars.length * p);
      return chars.map((ch, i) => (i < done ? ch : randomGlyph(ch))).join("");
    },
  },
  "shared-element-transition": {
    shape: "shared",
    controls: [DURATION, EASING],
    initial: { ...BASE, duration: 1200, easing: "ease-in-out" },
    count: 1,
    frames: () => [],
    gap: () => 0,
    custom: (list, v) => {
      const from = list.querySelector<HTMLElement>("[data-from]");
      const to = list.querySelector<HTMLElement>("[data-to]");
      const listScreen = list.querySelector<HTMLElement>("[data-screen]");
      const rest = list.querySelectorAll<HTMLElement>("[data-rest]");
      if (!from || !to || !listScreen) return;
      [to, listScreen, ...rest].forEach((el) =>
        el.getAnimations().forEach((a) => a.cancel()),
      );
      // 같은 그림이 목록의 작은 자리(처음)에서 상세의 큰 자리(끝)로 옮겨 간다(FLIP: 처음 자리를 재서 거꾸로 되돌려 놓고 풀어 준다)
      const a = from.getBoundingClientRect();
      const b = to.getBoundingClientRect();
      to.animate(
        [
          {
            transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`,
          },
          { transform: "none" },
        ],
        { duration: v.duration, easing: v.easing },
      );
      // 목록 화면은 앞 절반에 사라지고, 상세의 나머지 내용은 뒤 절반에 나타난다
      listScreen.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: v.duration / 2,
      });
      rest.forEach((el) =>
        el.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: v.duration / 2,
          delay: v.duration / 2,
          fill: "backwards",
        }),
      );
    },
  },
  parallax: {
    shape: "parallax",
    controls: [RATE],
    initial: { ...BASE },
    count: 1,
    frames: () => [],
    gap: () => 0,
    custom: (list, v) => {
      const box = list.querySelector<HTMLElement>("[data-scroller]");
      const bg = list.querySelector<HTMLElement>("[data-bg]");
      if (!box || !bg) return;
      // 글이 max만큼 올라가는 동안 배경은 (1 - 속도)만큼 아래로 밀려 결과적으로 느리게 올라간다
      const max = box.scrollHeight - box.clientHeight;
      linkToScroll(box, [
        {
          el: bg,
          frames: [
            { transform: "translateY(0px)" },
            { transform: `translateY(${Math.round((1 - v.rate) * max)}px)` },
          ],
        },
      ]);
      glide(box);
    },
  },
  "scroll-driven-animation": {
    shape: "scroll",
    controls: [DISTANCE],
    initial: { ...BASE, distance: 64 },
    count: 1,
    frames: () => [],
    gap: () => 0,
    custom: (list, v) => {
      const box = list.querySelector<HTMLElement>("[data-scroller]");
      const bar = list.querySelector<HTMLElement>("[data-progress]");
      if (!box || !bar) return;
      linkToScroll(box, [
        // 스크롤 전체 진행(scroll()) → 읽기 진행 막대
        { el: bar, frames: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }] },
        // 요소가 보이기 시작하는 구간(view() entry) → 카드가 떠오른다
        ...[...list.querySelectorAll<HTMLElement>("[data-reveal]")].map((el) => ({
          el,
          view: true,
          frames: [
            { opacity: 0, transform: `translateY(${v.distance}px)` },
            { opacity: 1, transform: "none" },
          ],
        })),
      ]);
      glide(box);
    },
  },
};

// 스크롤 진행에 애니메이션을 묶는다. 지원하면 CSS 스크롤 타임라인(ScrollTimeline·ViewTimeline),
// 아니면 스크롤 위치로 진행 시간을 직접 맞춘다(같은 결과).
type TimelineCtor = new (o: { source?: Element; subject?: Element }) => AnimationTimeline;
const detach = new WeakMap<HTMLElement, () => void>();
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
function linkToScroll(
  box: HTMLElement,
  items: { el: HTMLElement; frames: Keyframe[]; view?: boolean }[],
) {
  detach.get(box)?.();
  const g = globalThis as unknown as { ScrollTimeline?: TimelineCtor; ViewTimeline?: TimelineCtor };
  const native = !!(g.ScrollTimeline && g.ViewTimeline);
  const manual: { a: Animation; p: () => number }[] = [];
  for (const { el, frames, view } of items) {
    el.getAnimations().forEach((a) => a.cancel());
    if (native) {
      el.animate(frames, {
        timeline: view ? new g.ViewTimeline!({ subject: el }) : new g.ScrollTimeline!({ source: box }),
        fill: "both",
        ...(view ? { rangeStart: "entry 0%", rangeEnd: "entry 100%" } : {}),
      } as KeyframeAnimationOptions);
      continue;
    }
    const a = el.animate(frames, { duration: 1000, fill: "both" });
    a.pause();
    manual.push({
      a,
      p: view
        ? () => (box.getBoundingClientRect().bottom - el.getBoundingClientRect().top) / el.offsetHeight
        : () => box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight),
    });
  }
  const sync = () => manual.forEach(({ a, p }) => (a.currentTime = clamp01(p()) * 1000));
  sync();
  box.addEventListener("scroll", sync, { passive: true });
  detach.set(box, () => box.removeEventListener("scroll", sync));
}

// '재생': 스크롤 상자를 맨 위에서 맨 아래까지 2초 동안 대신 굴려 보여 준다(사용자가 직접 굴려도 같다)
const gliding = new WeakMap<HTMLElement, number>();
function glide(box: HTMLElement, ms = 2000) {
  cancelAnimationFrame(gliding.get(box) ?? 0);
  const max = box.scrollHeight - box.clientHeight;
  const start = performance.now();
  box.scrollTop = 0;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / ms);
    box.scrollTop = max * (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    if (t < 1) gliding.set(box, requestAnimationFrame(step));
  };
  gliding.set(box, requestAnimationFrame(step));
}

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
        : c.key === "bounce"
          ? `튕김 ${BOUNCE_LABEL[v.bounce]}`
          : c.key === "easing"
          ? v.easing
          : c.key === "distance"
            ? `${v.distance}px`
            : c.key === "gap"
              ? `간격 ${v.gap}ms`
              : `${v.duration}ms`,
    )
    .join(" · ");

// 곡선 그림: 가로 = 시간, 세로 = 진행. 스프링처럼 목표(1)를 넘는 곡선도 보이게 위아래 여유를 둔다.
function Curve({ easing, points }: { easing: string; points?: number[] }) {
  const [x1, y1, x2, y2] = BEZIER[easing] ?? BEZIER.linear;
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox={points ? "-4 -64 108 172" : "-4 -4 108 108"}
        className={`mx-auto mt-3 w-20 text-ink-muted ${points ? "h-28" : "h-20"}`}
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
        {points ? (
          <polyline
            points={points
              .map((y, i) => `${(i / (points.length - 1)) * 100},${100 - y * 100}`)
              .join(" ")}
            fill="none"
            className="stroke-accent"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d={`M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`}
            fill="none"
            className="stroke-accent"
            strokeWidth="4"
          />
        )}
      </svg>
      <p className="text-center text-xs text-ink-muted">
        가로: 시간 · 세로: 진행{points ? " (네모 위 = 목표를 지나침)" : ""}
      </p>
    </>
  );
}

function Stage({
  kind,
  values,
  easing,
  points,
  listRef,
}: {
  kind: Kind;
  values: string;
  easing: string;
  points?: number[];
  listRef: (el: HTMLUListElement | null) => void;
}) {
  const c = CONFIG[kind];
  const shape = c.shape ?? "cards";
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
            {kind === "spring" && (
              // 목표 자리 — 스프링은 여기를 지나쳤다가 돌아와 멈춘다
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-[calc(55%+13px)] w-0.5 bg-ink-muted"
              />
            )}
            <li className="h-7">
              <div className="size-7 rounded-full bg-accent" />
            </li>
          </ul>
          <Curve easing={easing} points={points} />
        </div>
      ) : shape === "drop" ? (
        // 공이 위에서 바닥(목표)으로 떨어진다 — 바운스는 바닥을 넘지 않고 튀어 오른다
        <div className="mt-2 grid grid-cols-[1fr_auto] items-start gap-4 rounded-xl bg-surface p-3">
          <ul
            ref={listRef}
            className="relative mx-auto h-[152px] w-24 border-b-4 border-ink-muted"
          >
            <li className="mx-auto size-7">
              <div className="size-7 rounded-full bg-accent" />
            </li>
          </ul>
          <div>
            <Curve easing={easing} points={points} />
          </div>
        </div>
      ) : shape === "stack" ? (
        // 두 화면이 같은 자리에 겹쳐 있다: 이전 화면이 사라지며 새 화면이 나타난다
        <div className="mt-2 rounded-xl bg-surface p-3">
          <ul ref={listRef} className="grid h-36">
            <li className="col-start-1 row-start-1 flex flex-col justify-end rounded-xl bg-plate p-4 opacity-0">
              <p className="text-sm text-ink-muted">이전 화면</p>
              <p className="text-xl font-bold">어제의 사진</p>
            </li>
            <li className="col-start-1 row-start-1 flex flex-col justify-end rounded-xl bg-accent-soft p-4">
              <p className="text-sm text-ink-muted">새 화면</p>
              <p className="text-xl font-bold">오늘의 사진</p>
            </li>
          </ul>
        </div>
      ) : shape === "scramble" ? (
        <div className="mt-2 rounded-xl bg-surface p-4">
          <ul ref={listRef}>
            <li className="min-h-8 font-mono text-2xl font-bold">
              {/* 뒤섞이는 글자는 숨기고, 화면 낭독기에는 완성된 글만 */}
              <span aria-hidden="true" data-text>
                {SCRAMBLED}
              </span>
              <span className="sr-only">{SCRAMBLED}</span>
            </li>
          </ul>
        </div>
      ) : shape === "shared" ? (
        <div className="mt-2 rounded-xl bg-surface p-3">
          <ul ref={listRef} className="relative h-48">
            {/* 목록 화면(처음) — 끝 상태에서는 상세 화면만 보인다 */}
            <li
              data-screen
              aria-hidden="true"
              className="absolute inset-0 grid grid-cols-3 content-start gap-2 opacity-0"
            >
              {["산", "바다", "숲"].map((t, i) => (
                <div key={t}>
                  <div
                    {...(i === 1 ? { "data-from": "" } : {})}
                    className={`h-16 rounded-lg ${i === 1 ? "bg-accent" : "bg-plate"}`}
                  />
                  <p className="mt-1 text-sm font-semibold">{t}</p>
                </div>
              ))}
            </li>
            {/* 상세 화면(끝) — 같은 그림이 크게 */}
            <li className="absolute inset-0">
              <div data-to className="h-28 origin-top-left rounded-lg bg-accent" />
              <p data-rest className="mt-2 text-lg font-bold">
                바다
              </p>
              <p data-rest className="text-sm text-ink-muted">
                목록에서 누른 그림이 그대로 커져 상세의 머리 그림이 됐어요.
              </p>
            </li>
          </ul>
        </div>
      ) : shape === "parallax" ? (
        <ul ref={listRef} className="mt-2">
          <li>
            <div
              data-scroller
              tabIndex={0}
              role="region"
              aria-label="패럴랙스 체험 스크롤 상자"
              className="relative h-56 overflow-y-auto rounded-xl bg-surface"
            >
              {/* 배경 층: 글보다 느리게 움직인다(산 그림) */}
              <div
                data-bg
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-56"
              >
                <svg viewBox="0 0 320 160" preserveAspectRatio="none" className="h-full w-full">
                  <circle cx="250" cy="40" r="18" className="fill-accent" />
                  <path d="M0 160 L70 70 L130 130 L200 50 L320 160 Z" className="fill-plate" />
                </svg>
              </div>
              {/* 앞 층: 보통 스크롤로 움직이는 글 */}
              <div className="relative space-y-24 px-4 pt-6 pb-40">
                {["1. 산 아래에서", "2. 능선을 따라", "3. 정상에서"].map((t) => (
                  <p
                    key={t}
                    className="w-fit rounded-lg border border-line bg-surface px-3 py-2 font-bold"
                  >
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </li>
        </ul>
      ) : shape === "scroll" ? (
        <ul ref={listRef} className="mt-2">
          <li className="relative overflow-hidden rounded-xl bg-surface">
            {/* 읽기 진행 막대: 스크롤한 만큼 찬다 */}
            <div
              data-progress
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-10 h-1.5 origin-left bg-accent"
            />
            <div
              data-scroller
              tabIndex={0}
              role="region"
              aria-label="스크롤 연동 체험 스크롤 상자"
              className="h-56 space-y-3 overflow-y-auto p-4 pt-5"
            >
              <p className="font-bold">아래로 굴려 보세요</p>
              {["토글", "모달", "바텀시트", "툴팁", "캐러셀", "스켈레톤"].map((t) => (
                <div key={t} data-reveal className="rounded-xl bg-plate p-4 font-semibold">
                  {t}
                </div>
              ))}
            </div>
          </li>
        </ul>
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

  const run = (list: HTMLUListElement | null, val: Values) => {
    if (list && c.custom) return c.custom(list, val);
    list?.querySelectorAll("li").forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      const anim = el.animate(c.frames(val, i), {
        ...timingOf(kind, val),
        delay: i * c.gap(val),
        iterations: c.iterations ?? 1,
        fill: c.fill ?? "backwards",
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
  };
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
                  [ctl.key]:
                    ctl.key === "easing" || ctl.key === "bounce"
                      ? raw
                      : Number(raw),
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
          points={c.curve?.(v)}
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
export const FadeOut = () => <Enter kind="fade-out" />;
export const Crossfade = () => <Enter kind="crossfade" />;
export const Spring = () => <Enter kind="spring" />;
export const Bounce = () => <Enter kind="bounce" />;
export const ScrambleText = () => <Enter kind="scramble-text" />;
export const SharedElementTransition = () => (
  <Enter kind="shared-element-transition" />
);
export const Parallax = () => <Enter kind="parallax" />;
export const ScrollDrivenAnimation = () => (
  <Enter kind="scroll-driven-animation" />
);
