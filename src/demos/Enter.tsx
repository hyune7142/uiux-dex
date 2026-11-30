"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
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
  | "scroll-driven-animation"
  | "ease-in-out"
  | "linear"
  | "cubic-bezier"
  | "step-easing"
  | "standard-easing"
  | "duration"
  | "keyframes"
  | "interpolation"
  | "asymmetric-timing"
  | "choreography"
  | "productive-expressive-motion"
  | "fade-through"
  | "scale-in"
  | "slide-in";
// 무대 모양: 카드 3·6개 / 하단 패널 / 공이 가로지르는 길 / 흐르는 띠 / 숫자 / 써지는 글
// / 겹친 두 화면 / 떨어지는 공 / 뒤섞이는 글 / 목록→상세 / 스크롤 상자(패럴랙스·스크롤 연동)
// / 속성 하나가 바뀌는 글 상자(보간) / 작은 화면 한 장(안무)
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
  | "scroll"
  | "interp"
  | "screen";
type Opt = { value: number | string; label: string };
type Control = {
  key: "duration" | "distance" | "gap" | "easing" | "bounce" | "rate" | "mode";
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
  /** 항목마다 다른 고르기(보간할 속성·안무 순서·키프레임 수·모션 스타일) */
  mode: string;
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

// 영어 화면용 조절 상자(값은 같고 글만 다르다). 여기 없는 조절 상자는 한국어 그대로 쓴다.
const CONTROL_EN = new Map<Control, Control>([
  [
    DURATION,
    {
      ...DURATION,
      label: "Speed",
      options: [
        { value: 150, label: "Very fast 150ms" },
        { value: 300, label: "Fast 300ms" },
        { value: 600, label: "Normal 600ms" },
        { value: 1200, label: "Slow 1200ms" },
        { value: 2400, label: "Very slow 2400ms" },
      ],
    },
  ],
  [
    EASING,
    {
      ...EASING,
      label: "Easing",
      options: [
        { value: "linear", label: "linear (constant)" },
        { value: "ease-in", label: "ease-in (slow start)" },
        { value: "ease-out", label: "ease-out (slow stop)" },
        { value: "ease-in-out", label: "ease-in-out (slow at both ends)" },
      ],
    },
  ],
  [
    PER_CHAR,
    {
      ...PER_CHAR,
      label: "Delay per character",
      options: [30, 60, 150, 400].map((v) => ({ value: v, label: `${v}ms per character` })),
      fmt: (v) => `${v.gap}ms per character`,
    },
  ],
  [
    RATE,
    {
      ...RATE,
      label: "Background speed",
      options: [
        { value: 1, label: "Same as text (no parallax)" },
        { value: 0.5, label: "Half speed" },
        { value: 0.15, label: "Almost still" },
      ],
      fmt: (v) => (v.rate === 1 ? "Background = text speed" : `Background at ${v.rate * 100}% speed`),
    },
  ],
]);
CONTROL_EN.set(DISTANCE, { ...DISTANCE, label: "Distance" });
const BOUNCE_LABEL_EN = { none: "None", soft: "Light", strong: "Strong" } as const;
CONTROL_EN.set(BOUNCE, {
  ...BOUNCE,
  label: "Bounce",
  options: (["none", "soft", "strong"] as const).map((b) => ({ value: b, label: BOUNCE_LABEL_EN[b] })),
  fmt: (v) => `Bounce ${BOUNCE_LABEL_EN[v.bounce].toLowerCase()}`,
});
CONTROL_EN.set(GAP, {
  ...GAP,
  label: "Interval",
  options: [0, 60, 150, 400].map((v) => ({ value: v, label: v ? `${v}ms` : "0ms (all at once)" })),
  fmt: (v) => `Interval ${v.gap}ms`,
});
const controlsOf = (kind: Kind, locale: Locale) =>
  locale === "en" ? CONFIG[kind].controls.map((c) => CONTROL_EN.get(c) ?? c) : CONFIG[kind].controls;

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

// 스텝 이징: CSS Easing 명세 §2.3.1의 계산(before flag 없음)을 그대로 옮겼다 — 곡선 그림용
const stepAt = (easing: string) => {
  const [, n = "1", pos = "end"] = easing.match(/steps\((\d+)(?:,\s*([\w-]+))?\)/) ?? [];
  const steps = Number(n);
  const p = pos === "start" ? "jump-start" : pos === "end" ? "jump-end" : pos;
  const jumps = p === "jump-none" ? steps - 1 : p === "jump-both" ? steps + 1 : steps;
  return (t: number) => {
    let cur = Math.floor(t * steps);
    if (p === "jump-start" || p === "jump-both") cur += 1;
    if (t >= 0 && cur < 0) cur = 0;
    if (t <= 1 && cur > jumps) cur = jumps;
    return cur / jumps;
  };
};

// cubic-bezier의 진행(y)이 0~1 밖으로 나가는 폭: 공이 길 안에 머물도록 목표 거리·출발점을 정한다
const bezierFit = (easing: string) => {
  const [, y1 = 0, , y2 = 1] = easing.match(/^cubic-bezier\((.+)\)$/)?.[1].split(",").map(Number) ?? [];
  let lo = 0;
  let hi = 1;
  for (let i = 0; i <= 100; i++) {
    const t = i / 100;
    const y = 3 * (1 - t) ** 2 * t * y1 + 3 * (1 - t) * t * t * y2 + t ** 3;
    lo = Math.min(lo, y);
    hi = Math.max(hi, y);
  }
  // 목표 거리 = 길의 55% 또는 넘침까지 들어가는 비율 중 작은 쪽, 출발점 = 뒤로 가는 만큼 오른쪽으로
  const span = Math.min(0.55, 1 / (hi - lo));
  return { start: +(-lo * span).toFixed(3), end: +((1 - lo) * span).toFixed(3) };
};

// 같은 거리를 가는 공에 고를 수 있는 곡선 — 값은 출처 원문 그대로
const CUSTOM_BEZIER: Control = {
  key: "easing",
  label: "곡선",
  options: [
    { value: "cubic-bezier(0.25, 0.1, 0.25, 1)", label: "(0.25, 0.1, 0.25, 1) = ease" },
    { value: "cubic-bezier(0.465, 0.183, 0.153, 0.946)", label: "(0.465, 0.183, 0.153, 0.946) web.dev 예" },
    { value: "cubic-bezier(0, 1.1, 0.8, 4)", label: "(0, 1.1, 0.8, 4) 1을 넘는 값 (MDN 예)" },
    { value: "cubic-bezier(0.1, -0.6, 0.2, 0)", label: "(0.1, -0.6, 0.2, 0) 0 아래 값 (MDN 예)" },
  ],
};
const STEPS: Control = {
  key: "easing",
  label: "계단",
  options: [
    { value: "steps(4, end)", label: "steps(4, end) 4칸" },
    { value: "steps(4, jump-start)", label: "steps(4, jump-start) 시작하자마자 한 칸" },
    { value: "steps(12, end)", label: "steps(12, end) 12칸" },
    { value: "steps(1, end)", label: "steps(1, end) = step-end" },
    { value: "linear", label: "linear (비교: 계단 없음)" },
  ],
};
CONTROL_EN.set(CUSTOM_BEZIER, {
  ...CUSTOM_BEZIER,
  label: "Curve",
  options: [
    { value: "cubic-bezier(0.25, 0.1, 0.25, 1)", label: "(0.25, 0.1, 0.25, 1) = ease" },
    { value: "cubic-bezier(0.465, 0.183, 0.153, 0.946)", label: "(0.465, 0.183, 0.153, 0.946) web.dev example" },
    { value: "cubic-bezier(0, 1.1, 0.8, 4)", label: "(0, 1.1, 0.8, 4) values above 1 (MDN example)" },
    { value: "cubic-bezier(0.1, -0.6, 0.2, 0)", label: "(0.1, -0.6, 0.2, 0) values below 0 (MDN example)" },
  ],
});
CONTROL_EN.set(STEPS, {
  ...STEPS,
  label: "Steps",
  options: [
    { value: "steps(4, end)", label: "steps(4, end) 4 steps" },
    { value: "steps(4, jump-start)", label: "steps(4, jump-start) one step right away" },
    { value: "steps(12, end)", label: "steps(12, end) 12 steps" },
    { value: "steps(1, end)", label: "steps(1, end) = step-end" },
    { value: "linear", label: "linear (comparison: no steps)" },
  ],
});
const STANDARD: Control = {
  key: "easing",
  label: "표준 이징",
  options: [
    { value: "cubic-bezier(0.4, 0, 0.2, 1)", label: "머티리얼 2 standard" },
    { value: "cubic-bezier(0.2, 0, 0, 1)", label: "머티리얼 3 standard" },
    { value: "cubic-bezier(0.2, 0, 0.38, 0.9)", label: "카본 standard (생산적)" },
    { value: "cubic-bezier(0.4, 0.14, 0.3, 1)", label: "카본 standard (표현적)" },
    { value: "ease-out", label: "CSS ease-out (비교)" },
  ],
};
const DURATION_MS: Control = {
  key: "duration",
  label: "지속 시간",
  options: [100, 200, 300, 500, 1000].map((v) => ({ value: v, label: `${v}ms` })),
};
const FRAMES: Control = {
  key: "mode",
  label: "키프레임",
  options: [
    { value: "2", label: "2개 (from·to)" },
    { value: "3", label: "3개 (0%·50%·100%)" },
    { value: "5", label: "5개 (25%마다)" },
  ],
  fmt: (v) => `키프레임 ${v.mode}개`,
};
// 키프레임 수별 위치(0~1)
const FRAME_AT: Record<string, number[]> = {
  "2": [0, 1],
  "3": [0, 0.5, 1],
  "5": [0, 0.25, 0.5, 0.75, 1],
};
const INTERP: Control = {
  key: "mode",
  label: "바뀌는 속성",
  options: [
    { value: "transform", label: "위치 (transform)" },
    { value: "opacity", label: "투명도 (opacity)" },
    { value: "font", label: "글꼴 (font-family)" },
  ],
  fmt: (v) => ({ transform: "위치", opacity: "투명도", font: "글꼴" })[v.mode] ?? v.mode,
};
const ENTER_MS: Control = {
  key: "duration",
  label: "들어올 때",
  options: [100, 200, 300, 500].map((v) => ({ value: v, label: `${v}ms` })),
  fmt: (v) => `들어올 때 ${v.duration}ms`,
};
const EXIT_MS: Control = {
  key: "gap",
  label: "나갈 때",
  options: [100, 200, 300, 500].map((v) => ({ value: v, label: `${v}ms` })),
  fmt: (v) => `나갈 때 ${v.gap}ms`,
};
// 열린 채 머무는 시간 — 들어오기·나가기를 나눠 보이게
const HOLD = 700;
const ORDER: Control = {
  key: "mode",
  label: "순서",
  options: [
    { value: "carbon", label: "카본 권장 순서" },
    { value: "together", label: "모두 동시에" },
    { value: "reverse", label: "거꾸로 (주요 버튼 먼저)" },
  ],
  fmt: (v) =>
    ({ carbon: "카본 권장 순서", together: "모두 동시에", reverse: "거꾸로" })[v.mode] ?? v.mode,
};
const STEP_GAP: Control = {
  key: "gap",
  label: "단계 간격",
  options: [60, 150, 400].map((v) => ({ value: v, label: `${v}ms` })),
  fmt: (v) => `단계 간격 ${v.gap}ms`,
};
// 작은 화면 한 장의 요소(위에서부터)와 카본 권장 순서의 몇 번째 단계인가
const SCREEN_ITEMS = ["머리줄", "제목·본문", "표 줄", "표 줄", "표 줄", "주요 버튼"];
const CARBON_RANK = [0, 1, 2, 2, 2, 3];
// 카본 원문의 생산적·표현적 표준 곡선. 시간은 이 사전이 고른 값(카본: 생산적이 표현적보다 훨씬 빠르다)
const STYLE = {
  productive: { easing: "cubic-bezier(0.2, 0, 0.38, 0.9)", duration: 240, label: "생산적" },
  expressive: { easing: "cubic-bezier(0.4, 0.14, 0.3, 1)", duration: 400, label: "표현적" },
} as const;
const STYLE_CTL: Control = {
  key: "mode",
  label: "모션 스타일",
  options: (["productive", "expressive"] as const).map((k) => ({
    value: k,
    label: `${STYLE[k].label} (${STYLE[k].duration}ms)`,
  })),
  fmt: (v) => {
    const s = STYLE[v.mode as keyof typeof STYLE];
    return `${s.label} · ${s.duration}ms · ${s.easing}`;
  },
};

// 스케일 인·아웃: 출처별 시작 크기(애틀래시안 95%, 머티리얼 디자인 2 Fade 80%, web.dev 115%)와 비교용 0%, 나가기
const SCALE_FROM: Control = {
  key: "mode",
  label: "시작 크기",
  options: [
    { value: "in-0.95", label: "95% → 100% (애틀래시안)" },
    { value: "in-0.8", label: "80% → 100% (머티리얼 디자인 2)" },
    { value: "in-1.15", label: "115% → 100% (web.dev)" },
    { value: "in-0", label: "0% → 100% (비교: 과한 줌)" },
    { value: "out-0.95", label: "나가기 100% → 95%" },
  ],
  fmt: (v) => {
    const [dir, at] = v.mode.split("-");
    return dir === "out" ? "나가기 100% → 95%" : `들어오기 ${Number(at) * 100}% → 100%`;
  },
};
// 영어 조절 상자(위 표보다 뒤에 선언된 조절 상자)
CONTROL_EN.set(DURATION_MS, { ...DURATION_MS, label: "Duration" });
CONTROL_EN.set(STANDARD, {
  ...STANDARD,
  label: "Standard easing",
  options: [
    { value: "cubic-bezier(0.4, 0, 0.2, 1)", label: "Material 2 standard" },
    { value: "cubic-bezier(0.2, 0, 0, 1)", label: "Material 3 standard" },
    { value: "cubic-bezier(0.2, 0, 0.38, 0.9)", label: "Carbon standard (productive)" },
    { value: "cubic-bezier(0.4, 0.14, 0.3, 1)", label: "Carbon standard (expressive)" },
    { value: "ease-out", label: "CSS ease-out (comparison)" },
  ],
});
CONTROL_EN.set(FRAMES, {
  ...FRAMES,
  label: "Keyframes",
  options: [
    { value: "2", label: "2 (from · to)" },
    { value: "3", label: "3 (0% · 50% · 100%)" },
    { value: "5", label: "5 (every 25%)" },
  ],
  fmt: (v) => `${v.mode} keyframes`,
});
CONTROL_EN.set(INTERP, {
  ...INTERP,
  label: "Property that changes",
  options: [
    { value: "transform", label: "Position (transform)" },
    { value: "opacity", label: "Opacity (opacity)" },
    { value: "font", label: "Font (font-family)" },
  ],
  fmt: (v) => ({ transform: "Position", opacity: "Opacity", font: "Font" })[v.mode] ?? v.mode,
});
CONTROL_EN.set(ENTER_MS, { ...ENTER_MS, label: "Entering", fmt: (v) => `Entering ${v.duration}ms` });
CONTROL_EN.set(EXIT_MS, { ...EXIT_MS, label: "Exiting", fmt: (v) => `Exiting ${v.gap}ms` });
CONTROL_EN.set(ORDER, {
  ...ORDER,
  label: "Order",
  options: [
    { value: "carbon", label: "Carbon's recommended order" },
    { value: "together", label: "All at once" },
    { value: "reverse", label: "Reversed (primary button first)" },
  ],
  fmt: (v) =>
    ({ carbon: "Carbon's recommended order", together: "All at once", reverse: "Reversed" })[v.mode] ?? v.mode,
});
CONTROL_EN.set(STEP_GAP, { ...STEP_GAP, label: "Gap between steps", fmt: (v) => `Step gap ${v.gap}ms` });
const STYLE_LABEL_EN = { productive: "Productive", expressive: "Expressive" } as const;
CONTROL_EN.set(STYLE_CTL, {
  ...STYLE_CTL,
  label: "Motion style",
  options: (["productive", "expressive"] as const).map((k) => ({
    value: k,
    label: `${STYLE_LABEL_EN[k]} (${STYLE[k].duration}ms)`,
  })),
  fmt: (v) => {
    const k = v.mode as keyof typeof STYLE;
    return `${STYLE_LABEL_EN[k]} · ${STYLE[k].duration}ms · ${STYLE[k].easing}`;
  },
});
CONTROL_EN.set(SCALE_FROM, {
  ...SCALE_FROM,
  label: "Starting size",
  options: [
    { value: "in-0.95", label: "95% → 100% (Atlassian)" },
    { value: "in-0.8", label: "80% → 100% (Material Design 2)" },
    { value: "in-1.15", label: "115% → 100% (web.dev)" },
    { value: "in-0", label: "0% → 100% (comparison: excessive zoom)" },
    { value: "out-0.95", label: "Exit 100% → 95%" },
  ],
  fmt: (v) => {
    const [dir, at] = v.mode.split("-");
    return dir === "out" ? "Exit 100% → 95%" : `Enter ${Number(at) * 100}% → 100%`;
  },
});
CONTROL_EN.set(LOOP, {
  ...LOOP,
  label: "Loop duration",
  options: [
    { value: 4000, label: "Fast 4s" },
    { value: 8000, label: "Normal 8s" },
    { value: 16000, label: "Slow 16s" },
  ],
  fmt: (v) => `${v.duration / 1000}s per loop`,
});
CONTROL_EN.set(OVERLAP, {
  ...OVERLAP,
  label: "New screen starts",
  options: [
    { value: 0, label: "At the same time (crossfade)" },
    { value: 0.5, label: "When halfway faded" },
    { value: 1, label: "After it fully disappears (fade through)" },
  ],
  fmt: (v) =>
    v.gap === 0 ? "At the same time" : v.gap === 1 ? "After it fully disappears" : "Half overlapped",
});
// 슬라이드 인: 들어오는 방향 — 감싼 영역 바깥에서 제자리로
const SLIDE_FROM = { bottom: "translateY(110%)", left: "translateX(-110%)", right: "translateX(110%)" } as const;
const SLIDE_LABEL = { bottom: "하단 패널", left: "왼쪽 패널", right: "오른쪽 패널" } as const;
const PANEL_EN = "Bottom panel";
const SLIDE_DIR: Control = {
  key: "mode",
  label: "들어오는 방향",
  options: [
    { value: "left", label: "왼쪽에서 (드로어처럼)" },
    { value: "right", label: "오른쪽에서 (플래그처럼)" },
    { value: "bottom", label: "아래에서 (= 슬라이드 업)" },
  ],
  fmt: (v) => ({ left: "왼쪽에서", right: "오른쪽에서", bottom: "아래에서" })[v.mode] ?? v.mode,
};
const SLIDE_LABEL_EN = { bottom: PANEL_EN, left: "Left panel", right: "Right panel" } as const;
CONTROL_EN.set(SLIDE_DIR, {
  ...SLIDE_DIR,
  label: "Direction it comes in from",
  options: [
    { value: "left", label: "From the left (like a drawer)" },
    { value: "right", label: "From the right (like a flag)" },
    { value: "bottom", label: "From below (= slide up)" },
  ],
  fmt: (v) => ({ left: "From the left", right: "From the right", bottom: "From below" })[v.mode] ?? v.mode,
});

const SCRAMBLED = "DESIGN 용어 사전";
const SCRAMBLED_EN = "DESIGN GLOSSARY";
const scrambledOf = (locale: Locale) => (locale === "en" ? SCRAMBLED_EN : SCRAMBLED);
const GLYPHS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*+=?/<>";
const randomGlyph = (ch: string) => {
  if (ch === " ") return " ";
  // 한글 자리는 아무 한글 음절로, 그 밖은 영문·기호로 — 글 폭이 크게 흔들리지 않게
  if (/[가-힣]/.test(ch))
    return String.fromCharCode(0xac00 + Math.floor(Math.random() * 11172));
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
};

const TYPED = "디자이너를 위한 용어 사전";
const TYPED_EN = "A glossary for designers";
const typedOf = (locale: Locale) => (locale === "en" ? TYPED_EN : TYPED);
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
const MARQUEE_WORDS_EN = ["Toggle", "Modal", "Bottom sheet", "Tooltip", "Carousel", "Skeleton"];

// 처음 값의 바탕: 실무에서 흔한 값
const BASE: Values = {
  duration: 300,
  distance: 24,
  gap: 60,
  easing: "ease-out",
  bounce: "soft",
  rate: 0.5,
  mode: "",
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
    curve?: (v: Values) => number[] | undefined;
    /** 기본(목록 li마다 같은 효과) 대신 직접 재생: 공유 요소·스크롤 연동 */
    custom?: (list: HTMLUListElement, v: Values) => void;
    /** 재생 시간·곡선을 값에서 따로 계산할 때(타이핑: 글자 수 × 글자 간격) */
    timing?: (v: Values, locale: Locale) => { duration: number; easing: string };
    /** 글자·숫자 효과: 진행률(0→1, 곡선 적용)에 맞는 글 */
    render?: (p: number, locale: Locale) => string;
    /** 요소마다 시작 지연을 따로 계산할 때(안무: 단계 순서) — 없으면 i × gap */
    delay?: (v: Values, i: number) => number;
    /** 길 무대에서 곡선 대신 키프레임 위치(0~1)를 표시 */
    marks?: (v: Values) => number[];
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
    timing: (v, locale) => ({ duration: [...typedOf(locale)].length * v.gap, easing: "linear" }),
    render: (p, locale) =>
      [...typedOf(locale)].slice(0, Math.floor([...typedOf(locale)].length * p)).join(""),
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
    render: (p, locale) => {
      const chars = [...scrambledOf(locale)];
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
  "ease-in-out": {
    shape: "track",
    controls: [EASING, DURATION],
    initial: { ...BASE, duration: 1200, easing: "ease-in-out" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
  },
  linear: {
    shape: "track",
    controls: [EASING, DURATION],
    initial: { ...BASE, duration: 1200, easing: "linear" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
  },
  "cubic-bezier": {
    shape: "track",
    controls: [CUSTOM_BEZIER, DURATION],
    initial: { ...BASE, duration: 1200, easing: "cubic-bezier(0.465, 0.183, 0.153, 0.946)" },
    count: 1,
    // 넘치는 곡선도 길 안에서 보이게 목표 거리를 곡선마다 줄인다(bezierFit)
    frames: (v) => {
      const { start, end } = bezierFit(v.easing);
      return [
        { transform: `translateX(calc((100% - 28px) * ${start}))` },
        { transform: `translateX(calc((100% - 28px) * ${end}))` },
      ];
    },
    gap: () => 0,
  },
  "step-easing": {
    shape: "track",
    controls: [STEPS, DURATION],
    initial: { ...BASE, duration: 2400, easing: "steps(4, end)" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
    curve: (v) => (v.easing.startsWith("steps(") ? sample(stepAt(v.easing), 240) : undefined),
  },
  "standard-easing": {
    shape: "track",
    controls: [STANDARD, DURATION],
    initial: { ...BASE, duration: 1200, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
  },
  duration: {
    shape: "track",
    controls: [DURATION_MS],
    initial: { ...BASE, duration: 300, easing: "ease-out" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
  },
  keyframes: {
    shape: "track",
    controls: [FRAMES, DURATION],
    initial: { ...BASE, duration: 2400, easing: "linear", mode: "3" },
    count: 1,
    // 키프레임마다 가로 위치를 정하고, 처음·끝이 아닌 홀수 번째 키프레임에서만 공을 위로 띄운다(사이 값은 브라우저가 채운다)
    frames: (v) =>
      FRAME_AT[v.mode].map((at, i, all) => ({
        offset: at,
        transform: `translate(calc((100% - 28px) * ${at}), ${i % 2 && i < all.length - 1 ? -14 : 0}px)`,
      })),
    gap: () => 0,
    marks: (v) => FRAME_AT[v.mode],
  },
  interpolation: {
    shape: "interp",
    controls: [INTERP, DURATION],
    initial: { ...BASE, duration: 2400, easing: "linear", mode: "font" },
    count: 1,
    frames: (v) =>
      v.mode === "transform"
        ? [{ transform: "translateX(0)" }, { transform: "translateX(96px)" }]
        : v.mode === "opacity"
          ? [{ opacity: 0.15 }, { opacity: 1 }]
          : [{ fontFamily: "serif" }, { fontFamily: "monospace" }],
    gap: () => 0,
    render: (p, locale) => `${locale === "en" ? "Progress" : "진행"} ${Math.round(p * 100)}%`,
    // 끝난 뒤에도 끝 값(옮긴 자리·바뀐 글꼴)을 남겨 처음 값과 비교하게
    fill: "forwards",
  },
  "asymmetric-timing": {
    shape: "panel",
    controls: [ENTER_MS, EXIT_MS],
    initial: { ...BASE, duration: 300, gap: 200 },
    count: 1,
    // 들어오기(ease-out) → 머묾 → 나가기(ease-in)를 한 애니메이션으로: 키프레임 위치를 시간 비율로 나눈다
    frames: (v) => {
      const total = v.duration + HOLD + v.gap;
      return [
        { offset: 0, transform: "translateY(110%)", easing: "ease-out" },
        { offset: v.duration / total, transform: "none" },
        { offset: (v.duration + HOLD) / total, transform: "none", easing: "ease-in" },
        { offset: 1, transform: "translateY(110%)" },
      ];
    },
    gap: () => 0,
    timing: (v) => ({ duration: v.duration + HOLD + v.gap, easing: "linear" }),
    // 나간 채로 남는다(끝나자마자 다시 나타나지 않게). '다시 재생'으로 또 들어온다
    fill: "forwards",
  },
  choreography: {
    shape: "screen",
    controls: [ORDER, STEP_GAP],
    initial: { ...BASE, duration: 300, gap: 150, mode: "carbon" },
    count: SCREEN_ITEMS.length,
    frames: () => [
      { opacity: 0, transform: "translateY(8px)" },
      { opacity: 1, transform: "none" },
    ],
    gap: () => 0,
    // 단계 × 간격, 같은 단계의 표 줄끼리는 20ms씩(카본 원문의 표 내용 스태거 값)
    delay: (v, i) => {
      const rank = v.mode === "together" ? 0 : v.mode === "reverse" ? 3 - CARBON_RANK[i] : CARBON_RANK[i];
      const row = SCREEN_ITEMS[i] === "표 줄" ? SCREEN_ITEMS.indexOf("표 줄") : i;
      return rank * v.gap + (v.mode === "together" ? 0 : (i - row) * 20);
    },
  },
  "productive-expressive-motion": {
    shape: "track",
    controls: [STYLE_CTL],
    initial: { ...BASE, mode: "productive" },
    count: 1,
    frames: () => [
      { transform: "translateX(0)" },
      { transform: "translateX(calc(100% - 28px))" },
    ],
    gap: () => 0,
    timing: (v) => {
      const s = STYLE[v.mode as keyof typeof STYLE];
      return { duration: s.duration, easing: s.easing };
    },
  },
  // 페이드 스루: 크로스페이드와 같은 무대에서 '다 사라진 뒤'가 처음 값. 들어오는 쪽은 92%→100%(머티리얼 디자인 2 원문)
  "fade-through": {
    shape: "stack",
    controls: [OVERLAP, DURATION],
    initial: { ...BASE, duration: 600, gap: 1, easing: "linear" },
    count: 2,
    frames: (_, i) =>
      i === 0
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: "scale(0.92)" },
            { opacity: 1, transform: "none" },
          ],
    gap: (v) => v.gap * v.duration,
  },
  "scale-in": {
    controls: [SCALE_FROM, DURATION],
    initial: { ...BASE, duration: 300, mode: "in-0.95" },
    count: 3,
    frames: (v) => {
      const [dir, at] = v.mode.split("-");
      const small = { opacity: 0, transform: `scale(${at})` };
      const full = { opacity: 1, transform: "none" };
      return dir === "out" ? [full, small] : [small, full];
    },
    gap: () => 0,
    // 나가기는 사라진 채로 남는다(들어오기는 끝 값이 원래 모습과 같다)
    fill: "both",
  },
  "slide-in": {
    shape: "panel",
    controls: [SLIDE_DIR, DURATION],
    initial: { ...BASE, duration: 600, mode: "left" },
    count: 1,
    frames: (v) => [
      { transform: SLIDE_FROM[v.mode as keyof typeof SLIDE_FROM] },
      { transform: "none" },
    ],
    gap: () => 0,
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

const timingOf = (kind: Kind, v: Values, locale: Locale = "ko") =>
  CONFIG[kind].timing?.(v, locale) ?? { duration: v.duration, easing: v.easing };

// 이징 곡선의 조절점(CSS 키워드 정의값) — 길 무대 아래에 곡선 모양을 함께 그린다
const BEZIER: Record<string, [number, number, number, number]> = {
  linear: [0, 0, 1, 1],
  "ease-in": [0.42, 0, 1, 1],
  "ease-out": [0, 0, 0.58, 1],
  "ease-in-out": [0.42, 0, 0.58, 1],
};

const describe = (kind: Kind, v: Values, locale: Locale = "ko") =>
  controlsOf(kind, locale)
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
function Curve({ easing, points, locale = "ko" }: { easing: string; points?: number[]; locale?: Locale }) {
  // 키워드 또는 cubic-bezier(x1, y1, x2, y2) 값에서 조절점을 읽는다
  const [x1, y1, x2, y2] =
    BEZIER[easing] ??
    (easing.match(/^cubic-bezier\((.+)\)$/)?.[1].split(",").map(Number) as
      | [number, number, number, number]
      | undefined) ??
    BEZIER.linear;
  // 스프링·바운스 점, 0~1을 벗어나는 조절점이면 위아래 여유를 둔다. 계단(스텝)은 0~1 안이라 네모만.
  const tall = points ? !easing.startsWith("steps(") : [y1, y2].some((y) => y > 1 || y < 0);
  const handles = !points && easing.startsWith("cubic-bezier(");
  // 조절점까지 들어가게 세로 범위를 넓힌다(0~1이면 네모 그대로)
  const top = Math.min(0, 100 - Math.max(y1, y2) * 100);
  const bottom = Math.max(100, 100 - Math.min(y1, y2) * 100);
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox={points && tall ? "-4 -64 108 172" : points ? "-4 -4 108 108" : `-4 ${top - 4} 108 ${bottom - top + 8}`}
        className={`mx-auto mt-3 w-20 text-ink-muted ${tall ? "h-28" : "h-20"}`}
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
          <>
            {handles && (
              // 조절점 두 개(P1·P2)와 끝점을 잇는 손잡이
              <g stroke="currentColor" strokeWidth="2" fill="currentColor">
                <line x1="0" y1="100" x2={x1 * 100} y2={100 - y1 * 100} />
                <line x1="100" y1="0" x2={x2 * 100} y2={100 - y2 * 100} />
                <circle cx={x1 * 100} cy={100 - y1 * 100} r="5" />
                <circle cx={x2 * 100} cy={100 - y2 * 100} r="5" />
              </g>
            )}
            <path
              d={`M0 100 C${x1 * 100} ${100 - y1 * 100} ${x2 * 100} ${100 - y2 * 100} 100 0`}
              fill="none"
              className="stroke-accent"
              strokeWidth="4"
            />
          </>
        )}
      </svg>
      <p className="text-center text-xs text-ink-muted">
        {locale === "en" ? "Across: time · Up: progress" : "가로: 시간 · 세로: 진행"}
        {tall ? (locale === "en" ? " (outside the box = overshoots or goes back)" : " (네모 밖 = 목표를 지나치거나 뒤로 감)") : ""}
        {handles ? (locale === "en" ? " · dots = control points" : " · 점 = 조절점") : ""}
      </p>
    </>
  );
}

function Stage({
  kind,
  values,
  panelLabel = "하단 패널",
  easing,
  points,
  marks,
  listRef,
  locale = "ko",
}: {
  kind: Kind;
  locale?: Locale;
  values: string;
  easing: string;
  points?: number[];
  marks?: number[];
  /** 패널 무대의 이름(슬라이드 인은 들어오는 방향에 따라) */
  panelLabel?: string;
  listRef: (el: HTMLUListElement | null) => void;
}) {
  const c = CONFIG[kind];
  const shape = c.shape ?? "cards";
  return (
    <figure data-stage className="min-w-0">
      <figcaption className="text-sm font-medium text-ink-muted tabular-nums">
        {values}
      </figcaption>
      {shape === "interp" ? (
        // 같은 글 상자에서 고른 속성 하나만 처음 값 → 끝 값으로 바뀐다
        <div className="mt-2 overflow-hidden rounded-xl bg-surface p-4">
          <ul ref={listRef}>
            <li className="w-fit rounded-lg bg-plate px-3 py-2">
              <span className="block text-2xl font-bold">{locale === "en" ? "Aa Gg" : "Aa 가나"}</span>
              {/* 바뀌는 진행률은 숨기고, 화면 낭독기에는 설명만 */}
              <span aria-hidden="true" data-text className="text-sm text-ink-muted tabular-nums">
                {locale === "en" ? "Progress 100%" : "진행 100%"}
              </span>
              <span className="sr-only">{locale === "en" ? "A text box that changes from the start value to the end value" : "처음 값에서 끝 값으로 바뀌는 글 상자"}</span>
            </li>
          </ul>
        </div>
      ) : shape === "screen" ? (
        // 작은 화면 한 장: 요소마다 고른 순서대로 들어온다
        <div className="mt-2 rounded-xl bg-surface p-3">
          <ul ref={listRef} className="space-y-2">
            {SCREEN_ITEMS.map((t, i) => (
              <li
                key={i}
                className={
                  t === "머리줄"
                    ? "rounded-lg bg-plate px-3 py-2 text-sm font-semibold"
                    : t === "주요 버튼"
                      ? "w-fit rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink"
                      : t === "표 줄"
                        ? "rounded-lg border border-line px-3 py-1.5 text-sm"
                        : "px-1"
                }
              >
                {t === "제목·본문" ? (
                  <>
                    <p className="font-bold">{locale === "en" ? "This month's orders" : "이번 달 주문"}</p>
                    <p className="text-sm text-ink-muted">{locale === "en" ? "12 more than last month." : "지난달보다 12건 늘었어요."}</p>
                  </>
                ) : t === "표 줄" ? (
                  locale === "en" ? `Order ${i - 1} · Shipping` : `주문 ${i - 1}번 · 배송 중`
                ) : t === "머리줄" ? (
                  locale === "en" ? "Store admin" : "가게 관리"
                ) : (
                  locale === "en" ? "Export orders" : "주문 내보내기"
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : shape === "panel" ? (
        // 감싼 영역이 넘치는 부분을 잘라 '아래에서 밀려 올라오는' 모양이 된다
        <div className="mt-2 flex h-40 items-end overflow-hidden rounded-xl bg-surface">
          <ul ref={listRef} className="w-full">
            <li className="mx-3 rounded-t-xl border border-b-0 border-line bg-plate px-4 pt-3 pb-6">
              {(panelLabel === "하단 패널" || panelLabel === PANEL_EN) && <div className="mx-auto h-1.5 w-10 rounded-full bg-line" />}
              <p data-panel-label className="mt-3 font-semibold">{panelLabel}</p>
            </li>
          </ul>
        </div>
      ) : shape === "track" ? (
        // 공이 같은 거리를 같은 시간에 가로지른다 — 곡선에 따라 빨라지고 느려지는 곳만 다르다
        <div className="mt-2 rounded-xl bg-surface p-3">
          <ul ref={listRef} className="relative h-7 overflow-hidden rounded-full bg-plate">
            {(kind === "spring" || kind === "cubic-bezier") && (
              // 목표 자리 — 스프링·넘치는 곡선은 여기를 지나쳤다가 돌아와 멈춘다
              <span
                aria-hidden="true"
                data-target
                style={{
                  left:
                    kind === "cubic-bezier"
                      ? `calc((100% - 28px) * ${bezierFit(easing).end} + 13px)`
                      : "calc(55% + 13px)",
                }}
                className="absolute inset-y-0 w-0.5 bg-ink-muted"
              />
            )}
            <li className="h-7">
              <div className="size-7 rounded-full bg-accent" />
            </li>
          </ul>
          {marks ? (
            <>
              {/* 키프레임 자리: 공이 이 점들을 차례로 지난다 */}
              <div aria-hidden="true" className="relative mt-2 h-3">
                {marks.map((at) => (
                  <span
                    key={at}
                    data-mark
                    style={{ left: `calc((100% - 28px) * ${at} + 10px)` }}
                    className="absolute top-0 size-2 rotate-45 bg-ink-muted"
                  />
                ))}
              </div>
              <p className="mt-1 text-center text-xs text-ink-muted">
                ◆ = {locale === "en" ? "keyframes" : "키프레임"} {marks.map((m) => `${m * 100}%`).join(" · ")}
              </p>
            </>
          ) : (
            <Curve easing={easing} points={points} locale={locale} />
          )}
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
            <Curve easing={easing} points={points} locale={locale} />
          </div>
        </div>
      ) : shape === "stack" ? (
        // 두 화면이 같은 자리에 겹쳐 있다: 이전 화면이 사라지며 새 화면이 나타난다
        <div className="mt-2 rounded-xl bg-surface p-3">
          <ul ref={listRef} className="grid h-36">
            <li className="col-start-1 row-start-1 flex flex-col justify-end rounded-xl bg-plate p-4 opacity-0">
              <p className="text-sm text-ink-muted">{locale === "en" ? "Previous screen" : "이전 화면"}</p>
              <p className="text-xl font-bold">{locale === "en" ? "Yesterday's photo" : "어제의 사진"}</p>
            </li>
            <li className="col-start-1 row-start-1 flex flex-col justify-end rounded-xl bg-accent-soft p-4">
              <p className="text-sm text-ink-muted">{locale === "en" ? "New screen" : "새 화면"}</p>
              <p className="text-xl font-bold">{locale === "en" ? "Today's photo" : "오늘의 사진"}</p>
            </li>
          </ul>
        </div>
      ) : shape === "scramble" ? (
        <div className="mt-2 rounded-xl bg-surface p-4">
          <ul ref={listRef}>
            <li className="min-h-8 font-mono text-2xl font-bold">
              {/* 뒤섞이는 글자는 숨기고, 화면 낭독기에는 완성된 글만 */}
              <span aria-hidden="true" data-text>
                {scrambledOf(locale)}
              </span>
              <span className="sr-only">{scrambledOf(locale)}</span>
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
              {(locale === "en" ? ["Mountain", "Sea", "Forest"] : ["산", "바다", "숲"]).map((t, i) => (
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
                {locale === "en" ? "Sea" : "바다"}
              </p>
              <p data-rest className="text-sm text-ink-muted">
                {locale === "en"
                  ? "The picture you tapped in the list grew into the detail screen's header image."
                  : "목록에서 누른 그림이 그대로 커져 상세의 머리 그림이 됐어요."}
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
              aria-label={locale === "en" ? "Parallax demo scroll box" : "패럴랙스 체험 스크롤 상자"}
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
                {(locale === "en" ? ["1. At the foot of the mountain", "2. Along the ridge", "3. At the summit"] : ["1. 산 아래에서", "2. 능선을 따라", "3. 정상에서"]).map((t) => (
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
              aria-label={locale === "en" ? "Scroll-driven demo scroll box" : "스크롤 연동 체험 스크롤 상자"}
              className="h-56 space-y-3 overflow-y-auto p-4 pt-5"
            >
              <p className="font-bold">{locale === "en" ? "Scroll down" : "아래로 굴려 보세요"}</p>
              {(locale === "en" ? MARQUEE_WORDS_EN : ["토글", "모달", "바텀시트", "툴팁", "캐러셀", "스켈레톤"]).map((t) => (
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
                  {(locale === "en" ? MARQUEE_WORDS_EN : MARQUEE_WORDS).map((w) => (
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
              <p className="text-sm text-ink-muted">{locale === "en" ? "Total users" : "누적 이용자"}</p>
              {/* 바뀌는 숫자는 숨기고, 화면 낭독기에는 최종 숫자만 */}
              <p className="text-3xl font-bold tabular-nums" aria-hidden="true">
                <span data-text>{won.format(COUNT_TO)}</span>{locale === "en" ? " users" : "명"}
              </p>
              <p className="sr-only">{won.format(COUNT_TO)}{locale === "en" ? " users" : "명"}</p>
            </li>
          </ul>
        </div>
      ) : shape === "typing" ? (
        <div className="mt-2 rounded-xl bg-surface p-4">
          <ul ref={listRef}>
            <li className="min-h-8 text-xl font-bold">
              <span aria-hidden="true">
                <span data-text>{typedOf(locale)}</span>
                <span className="ml-0.5 inline-block h-6 w-0.5 translate-y-1 bg-accent" />
              </span>
              <span className="sr-only">{typedOf(locale)}</span>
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
                <p className="mt-2 text-sm font-semibold">{locale === "en" ? "Card " : "카드 "}{i + 1}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}

const ENTER_TEXT = {
  ko: {
    replay: "다시 재생",
    resume: "계속 흐르게",
    pause: "멈춤",
    reduced: "움직임 줄이기 설정이 켜져 있어 자동으로 재생하지 않아요. 선택하거나 ‘다시 재생’을 누를 때만 보여 드려요.",
  },
  en: {
    replay: "Replay",
    resume: "Resume",
    pause: "Pause",
    reduced: "Reduce motion is on, so nothing plays automatically. It plays only when you choose an option or press ‘Replay’.",
  },
};

function Enter({ kind, locale = "ko" }: { kind: Kind; locale?: Locale }) {
  const x = ENTER_TEXT[locale];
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
        ...timingOf(kind, val, locale),
        delay: c.delay?.(val, i) ?? i * c.gap(val),
        iterations: c.iterations ?? 1,
        fill: c.fill ?? "backwards",
      });
      const render = c.render;
      const text = el.querySelector("[data-text]");
      if (!render || !text) return;
      // 글자·숫자 효과: 애니메이션의 진행률(곡선 적용)을 매 프레임 읽어 글을 바꾼다. 끝나거나 취소되면 완성된 글.
      const tick = () => {
        const p = anim.effect?.getComputedTiming().progress;
        text.textContent = render(p ?? 1, locale);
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
        {controlsOf(kind, locale).map((ctl) => (
          <div key={ctl.key} className="max-w-full">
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
                    ctl.key === "easing" || ctl.key === "bounce" || ctl.key === "mode"
                      ? raw
                      : Number(raw),
                } as Values;
                setV(next);
                replay(next); // 고르는 즉시 한 번 재생
              }}
              className="mt-1 h-10 max-w-full rounded-xl border border-line bg-surface px-3 text-sm font-semibold"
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
          {x.replay}
        </button>
        {looping && (
          <button type="button" onClick={togglePause} className={secondaryBtn}>
            {paused ? x.resume : x.pause}
          </button>
        )}
      </div>
      {reduced && (
        <p className="mt-3 text-sm text-ink-muted">
          {x.reduced}
        </p>
      )}
      <div className="mt-4">
        <Stage
          kind={kind}
          values={describe(kind, v, locale)}
          easing={timingOf(kind, v, locale).easing}
          points={c.curve?.(v)}
          marks={c.marks?.(v)}
          panelLabel={
            kind === "slide-in"
              ? (locale === "en" ? SLIDE_LABEL_EN : SLIDE_LABEL)[v.mode as keyof typeof SLIDE_LABEL]
              : locale === "en"
                ? PANEL_EN
                : undefined
          }
          listRef={(el) => void (mine.current = el)}
          locale={locale}
        />
      </div>
    </div>
  );
}

export const FadeUp = ({ locale }: { locale?: Locale }) => <Enter kind="fade-up" locale={locale} />;
export const FadeIn = ({ locale }: { locale?: Locale }) => <Enter kind="fade-in" locale={locale} />;
export const SlideUp = ({ locale }: { locale?: Locale }) => <Enter kind="slide-up" locale={locale} />;
export const Stagger = ({ locale }: { locale?: Locale }) => <Enter kind="stagger" locale={locale} />;
export const EaseIn = ({ locale }: { locale?: Locale }) => <Enter kind="ease-in" locale={locale} />;
export const EaseOut = ({ locale }: { locale?: Locale }) => <Enter kind="ease-out" locale={locale} />;
export const Marquee = ({ locale }: { locale?: Locale }) => <Enter kind="marquee" locale={locale} />;
export const CountUp = ({ locale }: { locale?: Locale }) => <Enter kind="count-up" locale={locale} />;
export const TypingEffect = ({ locale }: { locale?: Locale }) => <Enter kind="typing-effect" locale={locale} />;
export const FadeOut = ({ locale }: { locale?: Locale }) => <Enter kind="fade-out" locale={locale} />;
export const Crossfade = ({ locale }: { locale?: Locale }) => <Enter kind="crossfade" locale={locale} />;
export const Spring = ({ locale }: { locale?: Locale }) => <Enter kind="spring" locale={locale} />;
export const Bounce = ({ locale }: { locale?: Locale }) => <Enter kind="bounce" locale={locale} />;
export const ScrambleText = ({ locale }: { locale?: Locale }) => <Enter kind="scramble-text" locale={locale} />;
export const SharedElementTransition = ({ locale }: { locale?: Locale }) => (
  <Enter kind="shared-element-transition" locale={locale} />
);
export const Parallax = ({ locale }: { locale?: Locale }) => <Enter kind="parallax" locale={locale} />;
export const ScrollDrivenAnimation = ({ locale }: { locale?: Locale }) => (
  <Enter kind="scroll-driven-animation" locale={locale} />
);
export const EaseInOut = ({ locale }: { locale?: Locale }) => <Enter kind="ease-in-out" locale={locale} />;
export const Linear = ({ locale }: { locale?: Locale }) => <Enter kind="linear" locale={locale} />;
export const CubicBezier = ({ locale }: { locale?: Locale }) => <Enter kind="cubic-bezier" locale={locale} />;
export const StepEasing = ({ locale }: { locale?: Locale }) => <Enter kind="step-easing" locale={locale} />;
export const StandardEasing = ({ locale }: { locale?: Locale }) => <Enter kind="standard-easing" locale={locale} />;
export const Duration = ({ locale }: { locale?: Locale }) => <Enter kind="duration" locale={locale} />;
export const Keyframes = ({ locale }: { locale?: Locale }) => <Enter kind="keyframes" locale={locale} />;
export const Interpolation = ({ locale }: { locale?: Locale }) => <Enter kind="interpolation" locale={locale} />;
export const AsymmetricTiming = ({ locale }: { locale?: Locale }) => <Enter kind="asymmetric-timing" locale={locale} />;
export const Choreography = ({ locale }: { locale?: Locale }) => <Enter kind="choreography" locale={locale} />;
export const ProductiveExpressiveMotion = ({ locale }: { locale?: Locale }) => (
  <Enter kind="productive-expressive-motion" locale={locale} />
);
export const FadeThrough = ({ locale }: { locale?: Locale }) => <Enter kind="fade-through" locale={locale} />;
export const ScaleIn = ({ locale }: { locale?: Locale }) => <Enter kind="scale-in" locale={locale} />;
export const SlideIn = ({ locale }: { locale?: Locale }) => <Enter kind="slide-in" locale={locale} />;
