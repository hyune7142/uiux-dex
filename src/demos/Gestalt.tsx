"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Live, Pills } from "./ux";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 게슈탈트 원리 체험: 같은 점에 단서(간격·겉모습·경계·선·움직임)만 바꿔 묶음이 달라지는 것을 본다.
// 묶음은 눈으로만 보이므로, 지금 어떻게 묶여 보이기 쉬운지를 늘 글(role=status)로도 알린다.

type Shape = "circle" | "square" | "diamond";
const SHAPE: Record<Shape, string> = { circle: "rounded-full", square: "rounded-[3px]", diamond: "rounded-[3px] rotate-45 scale-[0.8]" };

function Dot({ shape = "circle", tone = "ink", size = 20, style }: { shape?: Shape; tone?: "ink" | "accent"; size?: number; style?: CSSProperties }) {
  return <span className={`block shrink-0 ${SHAPE[shape]} ${tone === "accent" ? "bg-accent" : "bg-ink"}`} style={{ width: size, height: size, ...style }} />;
}

/** 무대: 그림은 장식(aria-hidden)이고 같은 내용을 아래 글로 알린다 */
function Stage({ caption, children, result }: { caption: string; children: ReactNode; result: ReactNode }) {
  return (
    <figure data-stage className="mt-4 min-w-0">
      <figcaption className="text-sm font-medium text-ink-muted">{caption}</figcaption>
      <div aria-hidden="true" className="mt-2 flex min-h-36 items-center justify-center overflow-hidden rounded-xl border border-line bg-surface p-4">
        {children}
      </div>
      <Live className="mt-2">{result}</Live>
    </figure>
  );
}

const REGION_BG = "bg-[color-mix(in_srgb,var(--accent)_70%,var(--surface))]"; // 바탕 대비 3:1 이상

/* ───────── 게슈탈트 원리(상위): 같은 점 12개에 단서만 바꾸기 ───────── */

type Cue = "none" | "proximity" | "similarity" | "region" | "connect";
const CUE_TEXT: Record<Cue, string> = {
  none: "단서가 없어 12개가 한 덩어리로 보이기 쉬워요.",
  proximity: "근접성: 두 칸마다 틈을 넓혀, 세로 두 줄씩 세 묶음으로 보이기 쉬워요.",
  similarity: "유사성: 두 칸마다 모양(원·네모·마름모)을 바꿔, 같은 모양끼리 세 묶음으로 보이기 쉬워요.",
  region: "공통 영역: 두 칸씩 바탕을 깔아, 같은 바탕 안끼리 세 묶음으로 보이기 쉬워요.",
  connect: "연결성: 두 칸씩 선으로 이어, 이어진 둘씩 묶여 보이기 쉬워요.",
};

const GESTALT_TEXT = {
  ko: {
    cues: CUE_TEXT,
    legend: "묶는 단서",
    options: { none: "없음", proximity: "간격", similarity: "모양", region: "바탕", connect: "선" },
    caption: "같은 점 2줄 × 6칸 — 단서만 바꿔요",
    note: "점은 그대로예요. 간격·모양·바탕·선 하나만 바꿔도 묶음이 달라 보여요 — 원리마다 자세한 체험은 각 항목에서 해 볼 수 있어요.",
  },
  en: {
    cues: {
      none: "With no cue, all 12 dots tend to look like one clump.",
      proximity: "Proximity: wider gaps every two columns make them look like three groups of two columns.",
      similarity: "Similarity: changing the shape (circle, square, diamond) every two columns makes same shapes look like three groups.",
      region: "Common region: a backdrop behind every two columns makes dots on the same backdrop look like three groups.",
      connect: "Connectedness: lines joining every two dots make the joined pairs look grouped.",
    } as Record<Cue, string>,
    legend: "Grouping cue",
    options: { none: "None", proximity: "Spacing", similarity: "Shape", region: "Backdrop", connect: "Line" },
    caption: "The same dots, 2 rows × 6 columns — only the cue changes",
    note: "The dots never change. Changing just the spacing, shape, backdrop or lines makes them group differently — each principle has its own detailed demo on its page.",
  },
};

export function GestaltPrinciples({ locale = "ko" }: { locale?: Locale }) {
  const tx = GESTALT_TEXT[locale];
  const [cue, setCue] = useState<Cue>("none");
  const step = 36; // 점 20px + 간격 16px (390 폭에서도 상자 안에 들어가게)
  const extra = cue === "proximity" ? 24 : 0;
  const x = (c: number) => c * step + Math.floor(c / 2) * extra;
  const shapes: Shape[] = ["circle", "square", "diamond"];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={cue}
        options={[
          { value: "none", label: tx.options.none },
          { value: "proximity", label: tx.options.proximity },
          { value: "similarity", label: tx.options.similarity },
          { value: "region", label: tx.options.region },
          { value: "connect", label: tx.options.connect },
        ]}
        onChange={setCue}
      />
      <Stage caption={tx.caption} result={tx.cues[cue]}>
        <div className="relative" style={{ width: x(5) + 20, height: 20 + step }}>
          {cue === "region" &&
            [0, 2, 4].map((c) => <span key={c} className={`absolute rounded-lg ${REGION_BG}`} style={{ left: x(c) - 7, top: -7, width: step + 20 + 14, height: step + 20 + 14 }} />)}
          {cue === "connect" &&
            [0, 1].flatMap((r) => [0, 2, 4].map((c) => <span key={`${r}-${c}`} className="absolute h-[3px] bg-ink" style={{ left: x(c) + 20, top: r * step + 8.5, width: step - 20 }} />))}
          {[0, 1].flatMap((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => (
              <Dot key={`${r}-${c}`} shape={cue === "similarity" ? shapes[Math.floor(c / 2)] : "circle"} style={{ position: "absolute", left: x(c), top: r * step }} />
            )),
          )}
        </div>
      </Stage>
      <p className="mt-2 text-sm text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 근접성 ───────── */

const PROXIMITY_TEXT = {
  ko: {
    result: {
      even: (gap: number) => `간격이 모두 ${gap}px로 같아 12개가 한 덩어리로 보이기 쉬워요.`,
      cols: (wide: number, gap: number) => `가운데 세로 틈(${wide}px)이 다른 틈(${gap}px)보다 넓어, 왼쪽 6개·오른쪽 6개 두 묶음으로 보이기 쉬워요.`,
      rows: (wide: number, gap: number) => `줄 사이(${wide}px)가 점 사이(${gap}px)보다 넓어, 가로 4개씩 세 묶음으로 보이기 쉬워요.`,
    },
    legend: "간격",
    options: { even: "고르게", cols: "가운데 세로 틈", rows: "줄 사이 넓게" },
    mix: "모양(원·네모) 섞기",
    caption: "점 3줄 × 4칸",
    mixed: " 모양이 섞여도 묶음은 간격대로예요 — 근접성은 모양의 유사성을 이길 수 있어요(NN/g).",
    inner: "묶음 안 간격",
    between: "묶음 사이 간격",
    same: "(같음)",
  },
  en: {
    result: {
      even: (gap: number) => `Every gap is the same ${gap}px, so all 12 dots tend to look like one clump.`,
      cols: (wide: number, gap: number) => `The middle vertical gap (${wide}px) is wider than the others (${gap}px), so they tend to look like two groups: 6 on the left, 6 on the right.`,
      rows: (wide: number, gap: number) => `The space between rows (${wide}px) is wider than between dots (${gap}px), so they tend to look like three rows of 4.`,
    },
    legend: "Spacing",
    options: { even: "Even", cols: "Middle vertical gap", rows: "Wider row gaps" },
    mix: "Mix shapes (circles and squares)",
    caption: "Dots, 3 rows × 4 columns",
    mixed: " Even with mixed shapes, the groups follow the spacing — proximity can beat similarity of shape (NN/g).",
    inner: "Gap within groups",
    between: "Gap between groups",
    same: "(same)",
  },
};

export function Proximity({ locale = "ko" }: { locale?: Locale }) {
  const tx = PROXIMITY_TEXT[locale];
  const [mode, setMode] = useState<"even" | "cols" | "rows">("even");
  const [mixed, setMixed] = useState(false);
  const wide = 42;
  const gap = 10;
  const result = mode === "even" ? tx.result.even(gap) : mode === "cols" ? tx.result.cols(wide, gap) : tx.result.rows(wide, gap);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={mode}
        options={[
          { value: "even", label: tx.options.even },
          { value: "cols", label: tx.options.cols },
          { value: "rows", label: tx.options.rows },
        ]}
        onChange={setMode}
      />
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={mixed} onChange={(e) => setMixed(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        {tx.mix}
      </label>
      <Stage
        caption={tx.caption}
        result={
          <>
            {result}
            {mixed && mode !== "even" && tx.mixed}
          </>
        }
      >
        <div>
          {[0, 1, 2].map((r) => (
            <div key={r} className="flex" style={{ marginTop: r === 0 ? 0 : mode === "rows" ? wide : gap }}>
              {[0, 1, 2, 3].map((c) => (
                <Dot key={c} shape={mixed && (r + c) % 2 ? "square" : "circle"} style={{ marginLeft: c === 0 ? 0 : mode === "cols" && c === 2 ? wide : gap }} />
              ))}
            </div>
          ))}
        </div>
      </Stage>
      <p className="mt-2 text-sm text-ink-muted tabular-nums">
        {tx.inner} {gap}px · {tx.between} {mode === "even" ? `${gap}px ${tx.same}` : `${wide}px`}
      </p>
    </div>
  );
}

/* ───────── 유사성 ───────── */

type SimMode = "none" | "color" | "shape" | "size";
const SIM_TEXT = {
  ko: {
    result: {
      none: "모두 같아 12개가 한 덩어리로 보이기 쉬워요.",
      color: "색: 파랑인 1·3번째 줄과 파랑이 아닌 2번째 줄이 갈려 가로줄로 보이기 쉬워요. 떨어져 있는 1·3번째 줄도 같은 무리로 보여요.",
      shape: "모양: 원 칸과 네모 칸이 번갈아, 가로줄이 아니라 세로 4줄로 보이기 쉬워요(NN/g 그림과 같은 배치).",
      size: "크기: 큰 점 칸과 작은 점 칸이 번갈아, 세로줄로 갈려 보이기 쉬워요.",
    } as Record<SimMode, string>,
    legend: "같게 할 성질",
    options: { none: "없음", color: "색", shape: "모양", size: "크기" },
    caption: "점 3줄 × 4칸 — 간격은 모두 같아요",
  },
  en: {
    result: {
      none: "Everything is the same, so all 12 dots tend to look like one clump.",
      color: "Color: the blue 1st and 3rd rows split from the non-blue 2nd row, so they tend to look like horizontal rows. The 1st and 3rd rows, though apart, also look like one group.",
      shape: "Shape: circle columns and square columns alternate, so they tend to look like 4 vertical columns rather than rows (the same layout as NN/g's figure).",
      size: "Size: columns of large dots and small dots alternate, so they tend to split into vertical columns.",
    } as Record<SimMode, string>,
    legend: "Property to match",
    options: { none: "None", color: "Color", shape: "Shape", size: "Size" },
    caption: "Dots, 3 rows × 4 columns — all gaps are equal",
  },
};

export function Similarity({ locale = "ko" }: { locale?: Locale }) {
  const tx = SIM_TEXT[locale];
  const [mode, setMode] = useState<SimMode>("none");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={mode}
        options={[
          { value: "none", label: tx.options.none },
          { value: "color", label: tx.options.color },
          { value: "shape", label: tx.options.shape },
          { value: "size", label: tx.options.size },
        ]}
        onChange={setMode}
      />
      <Stage caption={tx.caption} result={tx.result[mode]}>
        <div className="grid grid-cols-4 gap-3.5">
          {[0, 1, 2].flatMap((r) =>
            [0, 1, 2, 3].map((c) => (
              <span key={`${r}-${c}`} className="flex size-6 items-center justify-center">
                <Dot
                  tone={mode === "color" && r !== 1 ? "accent" : "ink"}
                  shape={mode === "shape" && c % 2 ? "square" : "circle"}
                  size={mode === "size" ? (c % 2 ? 12 : 24) : 20}
                />
              </span>
            )),
          )}
        </div>
      </Stage>
    </div>
  );
}

/* ───────── 공통 영역 ───────── */

const REGION_TEXT = {
  ko: {
    none: "가운데 두 점이 가장 가까워(18px) 한 쌍으로 보이기 쉬워요 — 근접성.",
    split: (border: boolean) =>
      `${border ? "테두리가" : "바탕색이"} 가운데 두 점을 갈라, 거리는 그대로인데 바깥 점과 짝지은 두 쌍으로 보이기 쉬워요 — 공통 영역은 근접성을 이길 수 있어요(NN/g).`,
    legend: "영역",
    options: { none: "없음", border: "테두리", fill: "바탕색" },
    caption: "점 4개 — 점 사이 거리는 바꾸지 않아요",
  },
  en: {
    none: "The middle two dots are closest (18px), so they tend to look like a pair — proximity.",
    split: (border: boolean) =>
      `${border ? "The borders split" : "The background fills split"} the middle two dots; the distances are unchanged, yet they tend to look like two pairs, each with an outer dot — common region can beat proximity (NN/g).`,
    legend: "Region",
    options: { none: "None", border: "Border", fill: "Background fill" },
    caption: "4 dots — the distances between them never change",
  },
};

export function CommonRegion({ locale = "ko" }: { locale?: Locale }) {
  const tx = REGION_TEXT[locale];
  const [region, setRegion] = useState<"none" | "border" | "fill">("none");
  // 점 4개: 가운데 둘이 가장 가깝다(18px), 바깥 틈은 36px
  const xs = [0, 56, 94, 150];
  const box = (from: number, to: number) => ({ left: xs[from] - 6, width: xs[to] + 20 - xs[from] + 12 });
  const text = region === "none" ? tx.none : tx.split(region === "border");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={region}
        options={[
          { value: "none", label: tx.options.none },
          { value: "border", label: tx.options.border },
          { value: "fill", label: tx.options.fill },
        ]}
        onChange={setRegion}
      />
      <Stage caption={tx.caption} result={text}>
        <div className="relative h-8" style={{ width: 170 }}>
          {region !== "none" &&
            [box(0, 1), box(2, 3)].map((b, i) => (
              <span key={i} className={`absolute -top-1.5 h-11 rounded-lg ${region === "border" ? "border-2 border-ink-muted" : REGION_BG}`} style={b} />
            ))}
          {xs.map((x) => (
            <Dot key={x} style={{ position: "absolute", left: x, top: 6 }} />
          ))}
        </div>
      </Stage>
    </div>
  );
}

/* ───────── 연결성 ───────── */

const CONNECT_TEXT = {
  ko: {
    legend: "잇는 선",
    off: "없음",
    on: "다른 모양끼리 잇기",
    caption: "점 6개 — 간격은 모두 같아요",
    linked: "2·3번째, 4·5번째를 선으로 이었어요. 원과 네모로 모양이 달라도 이어진 둘씩 묶여 보이기 쉬워요 — 연결성은 작은 차이를 뒤집을 만큼 강해요(NN/g).",
    plain: "선이 없으면 같은 모양 둘씩(원 둘·네모 둘·원 둘) 묶여 보이기 쉬워요 — 유사성.",
  },
  en: {
    legend: "Connecting lines",
    off: "None",
    on: "Connect different shapes",
    caption: "6 dots — all gaps are equal",
    linked: "Lines now join the 2nd and 3rd, and the 4th and 5th dots. Even though circles and squares differ in shape, the joined pairs tend to look grouped — connectedness is strong enough to override small differences (NN/g).",
    plain: "Without lines, same shapes tend to pair up (two circles, two squares, two circles) — similarity.",
  },
};

export function UniformConnectedness({ locale = "ko" }: { locale?: Locale }) {
  const tx = CONNECT_TEXT[locale];
  const [lines, setLines] = useState(false);
  const shapes: Shape[] = ["circle", "circle", "square", "square", "circle", "circle"];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={lines ? "on" : "off"}
        options={[
          { value: "off", label: tx.off },
          { value: "on", label: tx.on },
        ]}
        onChange={(v) => setLines(v === "on")}
      />
      <Stage
        caption={tx.caption}
        result={
          lines
            ? tx.linked
            : tx.plain
        }
      >
        <div className="relative h-5" style={{ width: 5 * 38 + 20 }}>
          {lines && [1, 3].map((i) => <span key={i} className="absolute top-[8.5px] h-[3px] bg-ink" style={{ left: i * 38 + 20, width: 18 }} />)}
          {shapes.map((s, i) => (
            <Dot key={i} shape={s} style={{ position: "absolute", left: i * 38, top: 0 }} />
          ))}
        </div>
      </Stage>
    </div>
  );
}

/* ───────── 단순성(프래그넌츠) ───────── */

// 두 원(반지름 40, 중심 80·120)이 만나는 점 (100, 60 ± 34.64)
const T = "100 25.36";
const B = "100 94.64";
const PIECES = [
  { d: `M${T} A40 40 0 1 0 ${B} A40 40 0 0 1 ${T}Z`, dx: -18 }, // 왼쪽 초승달
  { d: `M${T} A40 40 0 0 1 ${B} A40 40 0 0 1 ${T}Z`, dx: 0 }, // 가운데 렌즈
  { d: `M${T} A40 40 0 1 1 ${B} A40 40 0 0 0 ${T}Z`, dx: 18 }, // 오른쪽 초승달
];

const PRAGNANZ_TEXT = {
  ko: {
    legend: "같은 선을 읽는 법",
    whole: "보이는 그대로",
    pieces: "조각으로 나눠 보기",
    caption: "겹친 선 그림",
    splitResult: "같은 선을 초승달 둘과 가운데 렌즈 하나로도 나눌 수 있어요. 하지만 이건 더 복잡한 해석이에요 — IxDF는 오륜기를 C자·렌즈 조각이 아니라 고리로 본다고 설명해요.",
    wholeResult: "원 두 개가 겹쳤다고 보기 쉬워요 — 가장 단순한 해석이에요(프래그넌츠).",
  },
  en: {
    legend: "How to read the same lines",
    whole: "As it looks",
    pieces: "Split into pieces",
    caption: "Overlapping line drawing",
    splitResult: "The same lines can also be split into two crescents and a lens in the middle. But that's a more complex reading — IxDF explains that we see the Olympic rings as rings, not as C-shapes and lens pieces.",
    wholeResult: "It's easy to see two overlapping circles — the simplest reading (Prägnanz).",
  },
};

export function Pragnanz({ locale = "ko" }: { locale?: Locale }) {
  const tx = PRAGNANZ_TEXT[locale];
  const [split, setSplit] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={split ? "pieces" : "whole"}
        options={[
          { value: "whole", label: tx.whole },
          { value: "pieces", label: tx.pieces },
        ]}
        onChange={(v) => setSplit(v === "pieces")}
      />
      <Stage
        caption={tx.caption}
        result={
          split
            ? tx.splitResult
            : tx.wholeResult
        }
      >
        <svg viewBox="0 0 200 120" className="h-32 w-full max-w-64 overflow-visible">
          {split ? (
            PIECES.map((p) => (
              <path key={p.dx} d={p.d} className="fill-none stroke-ink transition-transform duration-300 motion-reduce:transition-none" strokeWidth={3} style={{ transform: `translateX(${p.dx}px)` }} />
            ))
          ) : (
            <>
              <circle cx={80} cy={60} r={40} className="fill-none stroke-ink" strokeWidth={3} />
              <circle cx={120} cy={60} r={40} className="fill-none stroke-ink" strokeWidth={3} />
            </>
          )}
        </svg>
      </Stage>
    </div>
  );
}

/* ───────── 폐쇄성 ───────── */

const CLOSURE_TEXT = {
  ko: {
    gaps: [
      { value: 0, label: "없음", text: "선이 닫힌 원과 네모예요." },
      { value: 6, label: "조금", text: "선이 끊겨도 원과 네모로 메워 보기 쉬워요." },
      { value: 13, label: "많이", text: "빈틈이 커도 아직 원과 네모로 메워 보기 쉬워요." },
      { value: 21, label: "아주 많이", text: "남은 조각이 너무 적어요 — 정보가 너무 적으면 빈칸을 메우기 어렵다(NN/g)." },
    ],
    peeks: {
      none: "카드가 상자에 딱 맞아 옆에 더 있다는 단서가 없어요 — 완결 착각이 생길 수 있어요(NN/g).",
      part: "다음 카드가 한 장의 40% 정도 걸쳐 보여, 옆에 더 있다는 신호가 돼요(NN/g).",
      sliver: "걸친 조각이 너무 작아 놓치기 쉬워요(NN/g).",
    },
    gapLegend: "선의 빈틈",
    shapesCaption: "끊긴 선으로 그린 원과 네모",
    peekLegend: "캐러셀의 다음 카드",
    peekOptions: { none: "안 보이게", part: "40% 걸치게", sliver: "끝만 살짝" },
    railCaption: "가로로 넘기는 카드 줄(모형)",
    cards: ["추천 1", "추천 2", "추천 3"],
  },
  en: {
    gaps: [
      { value: 0, label: "None", text: "The lines form a closed circle and square." },
      { value: 6, label: "A little", text: "Even with broken lines, it's easy to fill them in as a circle and a square." },
      { value: 13, label: "A lot", text: "Even with large gaps, they still read easily as a circle and a square." },
      { value: 21, label: "Very large", text: "Too few pieces remain — with too little information, the gaps are hard to fill in (NN/g)." },
    ],
    peeks: {
      none: "The card fits the box exactly, so there's no hint that more lie to the side — this can create an illusion of completeness (NN/g).",
      part: "About 40% of the next card peeks in, signaling that there's more to the side (NN/g).",
      sliver: "The peeking sliver is too small and easy to miss (NN/g).",
    },
    gapLegend: "Gaps in the lines",
    shapesCaption: "A circle and a square drawn with broken lines",
    peekLegend: "Next card in the carousel",
    peekOptions: { none: "Hidden", part: "40% peek", sliver: "Just the edge" },
    railCaption: "A horizontally swiping card row (mock-up)",
    cards: ["Pick 1", "Pick 2", "Pick 3"],
  },
};
const PEEKS = {
  none: { w: "100%" },
  part: { w: "68%" },
  sliver: { w: "94%" },
};

export function Closure({ locale = "ko" }: { locale?: Locale }) {
  const tx = CLOSURE_TEXT[locale];
  const [gap, setGap] = useState(6);
  const [peek, setPeek] = useState<keyof typeof PEEKS>("part");
  const g = tx.gaps.find((x) => x.value === gap)!;
  // 4조각 + 4빈틈 = 100. 원은 3·6·9·12시, 네모는 변 가운데에 빈틈이 오게 민다
  const dash = { strokeDasharray: `${25 - gap} ${gap}`, strokeDashoffset: -gap / 2 };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills legend={tx.gapLegend} value={gap} options={tx.gaps} onChange={setGap} />
      <Stage caption={tx.shapesCaption} result={g.text}>
        <svg viewBox="0 0 200 90" className="h-24 w-full max-w-60">
          <circle cx={50} cy={45} r={36} pathLength={100} className="fill-none stroke-ink" strokeWidth={4} style={dash} />
          <rect x={114} y={9} width={72} height={72} pathLength={100} className="fill-none stroke-ink" strokeWidth={4} style={{ ...dash, strokeDashoffset: 12.5 - gap / 2 }} />
        </svg>
      </Stage>

      <div className="mt-5">
        <Pills
          legend={tx.peekLegend}
          value={peek}
          options={[
            { value: "none", label: tx.peekOptions.none },
            { value: "part", label: tx.peekOptions.part },
            { value: "sliver", label: tx.peekOptions.sliver },
          ]}
          onChange={setPeek}
        />
        <Stage caption={tx.railCaption} result={tx.peeks[peek]}>
          {/* 넘기는 줄: 뒤 카드는 일부러 상자 밖으로 나가 잘린다 */}
          <div data-peek className="flex w-full max-w-72 gap-2 overflow-hidden">
            {tx.cards.map((t) => (
              <span key={t} className="flex h-20 shrink-0 items-end rounded-lg bg-plate p-2 text-sm font-bold" style={{ width: PEEKS[peek].w }}>
                {t}
              </span>
            ))}
          </div>
        </Stage>
      </div>
    </div>
  );
}

/* ───────── 전경-배경 ───────── */

const SCRIMS = {
  none: { cls: "" },
  dim: { cls: "bg-black/45" },
  blur: { cls: "backdrop-blur-[3px] bg-black/10" },
};
const FIGURE_TEXT = {
  ko: {
    scrims: {
      none: "뒤 화면이 그대로라 창과 뒤가 같은 밝기예요 — 무엇이 앞인지 덜 또렷해요.",
      dim: "뒤를 어둡게 덮어 창이 전경으로 또렷해졌어요(The Decision Lab).",
      blur: "뒤를 흐리게 해 창이 전경으로 또렷해졌어요(The Decision Lab).",
    },
    legend: "창 뒤 화면",
    options: { none: "그대로", dim: "어둡게", blur: "흐리게" },
    caption: "작은 화면 모형 — 창은 이 상자 안에서만 떠요",
    cart: "장바구니",
    item: "무선 이어폰 1개 · 89,000원",
    order: "주문하기",
    dialogTitle: "주문을 확정할까요? (체험)",
    dialogBody: "실제 주문은 되지 않아요. Esc로도 닫혀요.",
    close: "닫기",
    idle: "주문하기를 누르면 창이 떠요. 뒤 화면을 어떻게 둘지 골라 비교해 보세요.",
  },
  en: {
    scrims: {
      none: "The screen behind is untouched, so the dialog and background share the same brightness — it's less clear what's in front.",
      dim: "Dimming the background makes the dialog stand out clearly as the figure (The Decision Lab).",
      blur: "Blurring the background makes the dialog stand out clearly as the figure (The Decision Lab).",
    },
    legend: "Screen behind the dialog",
    options: { none: "As is", dim: "Dim", blur: "Blur" },
    caption: "A small screen mock-up — the dialog only opens inside this box",
    cart: "Cart",
    item: "Wireless earbuds × 1 · $89.00",
    order: "Place order",
    dialogTitle: "Confirm your order? (demo)",
    dialogBody: "No real order is placed. Esc also closes it.",
    close: "Close",
    idle: "Press Place order to open the dialog. Choose how to treat the screen behind and compare.",
  },
};

export function FigureGround({ locale = "ko" }: { locale?: Locale }) {
  const tx = FIGURE_TEXT[locale];
  const id = useId();
  const [scrim, setScrim] = useState<keyof typeof SCRIMS>("dim");
  const [open, setOpen] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) return void (first.current = false);
    (open ? title : opener).current?.focus();
  }, [open]);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={scrim}
        options={[
          { value: "none", label: tx.options.none },
          { value: "dim", label: tx.options.dim },
          { value: "blur", label: tx.options.blur },
        ]}
        onChange={setScrim}
      />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">{tx.caption}</figcaption>
        <div className="relative mt-2 overflow-hidden rounded-xl border border-line bg-surface" onKeyDown={(e) => e.key === "Escape" && open && setOpen(false)}>
          <div inert={open} className="p-4">
            <p className="font-bold">{tx.cart}</p>
            <p className="mt-1 text-sm text-ink-muted">{tx.item}</p>
            <div aria-hidden="true" className="mt-3 space-y-2">
              <div className="h-3 w-4/5 rounded bg-plate" />
              <div className="h-3 w-3/5 rounded bg-plate" />
            </div>
            <button ref={opener} type="button" className={`${primaryBtn} mt-4`} onClick={() => setOpen(true)}>
              {tx.order}
            </button>
          </div>
          {open && (
            <div className={`absolute inset-0 flex items-center justify-center p-4 ${SCRIMS[scrim].cls}`}>
              <div role="group" aria-labelledby={`${id}-t`} className="w-full max-w-64 rounded-2xl bg-surface p-4 shadow-xl ring-1 ring-line">
                <h4 id={`${id}-t`} ref={title} tabIndex={-1} className="font-bold outline-none">
                  {tx.dialogTitle}
                </h4>
                <p className="mt-1 text-sm text-ink-muted">{tx.dialogBody}</p>
                <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setOpen(false)}>
                  {tx.close}
                </button>
              </div>
            </div>
          )}
        </div>
        <Live className="mt-2">{open ? tx.scrims[scrim] : tx.idle}</Live>
      </figure>
    </div>
  );
}

/* ───────── 연속성 ───────── */

// 두 직선이 X자로 엇갈린다: A는 (20,20)→(180,100), B는 (20,100)→(180,20). 점은 x 20px마다
const XS = [20, 40, 60, 80, 100, 120, 140, 160, 180];
const CONTINUITY_TEXT = {
  ko: {
    menu: ["홈", "소식", "상품", "문의", "내 정보"],
    result: {
      none: "엇갈린 점들이 매끄럽게 이어지는 두 직선(X)으로 보이기 쉬워요 — 가운데서 꺾이는 두 꺾쇠(> <)보다요.",
      lines: "두 직선으로 칠했어요(파랑·회색). 눈은 이렇게 가장 매끄러운 길을 따라가요(IxDF).",
      v: "가운데서 꺾이는 두 꺾쇠(> <)로 칠했어요. 이렇게 나눌 수도 있지만 길이 갑자기 꺾여 덜 자연스러워요.",
    },
    paintLegend: "점 칠하기",
    paint: { none: "칠하지 않기", lines: "두 직선으로", v: "꺾쇠 둘로" },
    caption: "엇갈린 두 줄의 점",
    menuLegend: "메뉴 줄",
    menuOptions: { line: "한 줄 정렬", jagged: "들쭉날쭉" },
    menuCaption: "가로 메뉴 모형",
    menuLine: "한 줄로 늘어서 눈이 왼쪽에서 오른쪽으로 이어서 훑어요(The Decision Lab — 한 줄 내비게이션).",
    menuJagged: "높이가 들쭉날쭉해 이어지는 선이 끊겼어요(이 사전의 체험).",
  },
  en: {
    menu: ["Home", "News", "Shop", "Contact", "My account"],
    result: {
      none: "The crossing dots tend to look like two smoothly continuing straight lines (X) — rather than two chevrons that bend in the middle (> <).",
      lines: "Painted as two straight lines (blue and gray). The eye follows the smoothest path like this (IxDF).",
      v: "Painted as two chevrons that bend in the middle (> <). You can split them this way, but the sudden bend feels less natural.",
    },
    paintLegend: "Paint the dots",
    paint: { none: "Don't paint", lines: "As two lines", v: "As two chevrons" },
    caption: "Two crossing rows of dots",
    menuLegend: "Menu row",
    menuOptions: { line: "Aligned in a row", jagged: "Jagged" },
    menuCaption: "Horizontal menu mock-up",
    menuLine: "Lined up in one row, the eye scans continuously from left to right (The Decision Lab — single-row navigation).",
    menuJagged: "The uneven heights break the continuous line (this dictionary's demo).",
  },
};

export function Continuity({ locale = "ko" }: { locale?: Locale }) {
  const tx = CONTINUITY_TEXT[locale];
  const [paint, setPaint] = useState<"none" | "lines" | "v">("none");
  const [menu, setMenu] = useState<"line" | "jagged">("line");
  const color = (line: "A" | "B", x: number) =>
    x === 100 || paint === "none" ? "fill-ink" : paint === "lines" ? (line === "A" ? "fill-accent" : "fill-ink-muted") : x < 100 ? "fill-accent" : "fill-ink-muted";
  const text = tx.result[paint];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.paintLegend}
        value={paint}
        options={[
          { value: "none", label: tx.paint.none },
          { value: "lines", label: tx.paint.lines },
          { value: "v", label: tx.paint.v },
        ]}
        onChange={setPaint}
      />
      <Stage caption={tx.caption} result={text}>
        <svg viewBox="0 0 200 120" className="h-32 w-full max-w-64">
          {XS.map((x) => (
            <g key={x}>
              <circle cx={x} cy={20 + (x - 20) / 2} r={6} className={color("A", x)} />
              {x !== 100 && <circle cx={x} cy={100 - (x - 20) / 2} r={6} className={color("B", x)} />}
            </g>
          ))}
        </svg>
      </Stage>

      <div className="mt-5">
        <Pills
          legend={tx.menuLegend}
          value={menu}
          options={[
            { value: "line", label: tx.menuOptions.line },
            { value: "jagged", label: tx.menuOptions.jagged },
          ]}
          onChange={setMenu}
        />
        <Stage caption={tx.menuCaption} result={menu === "line" ? tx.menuLine : tx.menuJagged}>
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm font-bold">
            {tx.menu.map((m, i) => (
              <span key={m} style={{ transform: menu === "jagged" ? `translateY(${[0, 14, -10, 8, -14][i]}px)` : undefined }}>
                {m}
              </span>
            ))}
          </div>
        </Stage>
      </div>
    </div>
  );
}

/* ───────── 공동 운명 ───────── */

const GROUPS = { even: [1, 3, 4, 6], left: [0, 1, 2, 3] };
const FATE_TEXT = {
  ko: {
    groupLabel: { even: "2·4·5·7번", left: "1~4번" },
    arrows: (g: string) => `${g} 점에만 같은 방향 화살표를 달았어요. 움직이지 않아도 화살표 같은 단서로 한 무리로 보일 수 있어요(IxDF).`,
    moving: (g: string) => `${g} 점이 같이 오르내려, 가만있는 나머지와 따로 한 무리로 보이기 쉬워요(NN/g).`,
    still: "모두 멈춰 있어 8개가 한 줄로 보여요. '움직이기'를 눌러 보세요.",
    legendGroup: "같이 움직일 점",
    legendView: "보여 주는 방법",
    motion: "움직임",
    arrowsOpt: "화살표(멈춘 그림)",
    reduced: "움직임 줄이기 설정이 켜져 있어 멈춘 그림으로 먼저 보여 드려요. '움직임'을 고르고 버튼을 누를 때만 움직여요.",
    stop: "멈춤",
    play: "움직이기",
    caption: "점 8개 — 번호는 왼쪽부터",
  },
  en: {
    groupLabel: { even: "2, 4, 5, 7", left: "1–4" },
    arrows: (g: string) => `Only dots ${g} have arrows pointing the same way. Even without motion, a cue like arrows can make them look like one group (IxDF).`,
    moving: (g: string) => `Dots ${g} rise and fall together, so they tend to look like one group apart from the still ones (NN/g).`,
    still: "Everything is still, so the 8 dots look like one row. Press 'Move' to try it.",
    legendGroup: "Dots that move together",
    legendView: "How to show it",
    motion: "Motion",
    arrowsOpt: "Arrows (still image)",
    reduced: "Reduce motion is on, so we show a still image first. Dots move only when you choose 'Motion' and press the button.",
    stop: "Stop",
    play: "Move",
    caption: "8 dots — numbered from the left",
  },
};

export function CommonFate({ locale = "ko" }: { locale?: Locale }) {
  const tx = FATE_TEXT[locale];
  const GROUP_LABEL = tx.groupLabel;
  const reduced = useReducedMotion();
  const [group, setGroup] = useState<keyof typeof GROUPS>("even");
  const [view, setView] = useState<"motion" | "arrows" | null>(null);
  const [playing, setPlaying] = useState(false);
  const row = useRef<HTMLDivElement>(null);
  const shown = view ?? (reduced ? "arrows" : "motion");
  const members = GROUPS[group];
  useEffect(() => {
    if (shown !== "motion" || !playing) return;
    const anims = [...(row.current?.querySelectorAll<HTMLElement>("[data-mover]") ?? [])].map((el) =>
      el.animate([{ transform: "translateY(0)" }, { transform: "translateY(-14px)" }, { transform: "translateY(0)" }], { duration: 1200, easing: "ease-in-out", iterations: Infinity }),
    );
    return () => anims.forEach((a) => a.cancel());
  }, [shown, playing, group]);
  const text =
    shown === "arrows"
      ? tx.arrows(GROUP_LABEL[group])
      : playing
        ? tx.moving(GROUP_LABEL[group])
        : tx.still;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legendGroup}
        value={group}
        options={[
          { value: "even", label: GROUP_LABEL.even },
          { value: "left", label: GROUP_LABEL.left },
        ]}
        onChange={setGroup}
      />
      <div className="mt-3">
        <Pills
          legend={tx.legendView}
          value={shown}
          options={[
            { value: "motion", label: tx.motion },
            { value: "arrows", label: tx.arrowsOpt },
          ]}
          onChange={(v) => {
            setView(v);
            setPlaying(false);
          }}
        />
      </div>
      {reduced && <p className="mt-2 text-sm text-ink-muted">{tx.reduced}</p>}
      {shown === "motion" && (
        <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setPlaying(!playing)}>
          {playing ? tx.stop : tx.play}
        </button>
      )}
      <Stage caption={tx.caption} result={text}>
        <div ref={row} className="flex gap-2 pt-6">
          {Array.from({ length: 8 }, (_, i) => {
            const on = members.includes(i);
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <span className="relative" data-mover={on ? "" : undefined} style={shown === "arrows" && on ? { transform: "translateY(-10px)" } : undefined}>
                  {shown === "arrows" && on && <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-sm font-bold text-accent">↑</span>}
                  <Dot />
                </span>
                <span className="text-xs text-ink-muted tabular-nums">{i + 1}</span>
              </div>
            );
          })}
        </div>
      </Stage>
    </div>
  );
}

/* ───────── 대칭성 ───────── */

const SYM_TEXT = {
  ko: {
    legend: "배치",
    sym: "대칭",
    skew: "한쪽으로 쏠림",
    axis: "가운데 축 보이기",
    caption: "검색 서비스 첫 화면 모형",
    symResult: "제목·검색창·두 버튼이 가운데 축에 맞춰 양쪽이 거울처럼 같아, 한 묶음으로 균형 있게 보이기 쉬워요(IxDF — 구글 첫 화면은 거의 대칭).",
    skewResult: "요소가 왼쪽으로 몰리고 크기도 제각각이라 한쪽으로 기울어 보여요. 대칭이 아니어도 크기가 다른 요소를 가상의 중심에 맞추면 균형을 잡을 수 있어요(IxDF).",
    title: "찾기",
    search: "검색",
    suggest: "추천",
  },
  en: {
    legend: "Layout",
    sym: "Symmetrical",
    skew: "Lopsided",
    axis: "Show the center axis",
    caption: "Mock-up of a search service home page",
    symResult: "The title, search box and two buttons line up on the center axis and mirror each other, so they tend to look like one balanced group (IxDF — Google's home page is nearly symmetrical).",
    skewResult: "The elements crowd to the left and vary in size, so it looks tilted to one side. Even without symmetry, you can achieve balance by arranging elements of different sizes around an imaginary center point (IxDF).",
    title: "Find",
    search: "Search",
    suggest: "Suggest",
  },
};

export function Symmetry({ locale = "ko" }: { locale?: Locale }) {
  const tx = SYM_TEXT[locale];
  const [sym, setSym] = useState(true);
  const [axis, setAxis] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={sym ? "sym" : "skew"}
        options={[
          { value: "sym", label: tx.sym },
          { value: "skew", label: tx.skew },
        ]}
        onChange={(v) => setSym(v === "sym")}
      />
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={axis} onChange={(e) => setAxis(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        {tx.axis}
      </label>
      <Stage
        caption={tx.caption}
        result={
          sym
            ? tx.symResult
            : tx.skewResult
        }
      >
        <div className={`relative flex w-full max-w-72 flex-col gap-3 py-2 ${sym ? "items-center" : "items-start"}`}>
          {axis && <span className="absolute inset-y-0 left-1/2 w-0 border-l-2 border-dashed border-accent" />}
          <span className={`font-black ${sym ? "text-2xl" : "text-xl"}`}>{tx.title}</span>
          <span className={`h-9 rounded-full border-2 border-ink-muted ${sym ? "w-56" : "w-40"}`} />
          <span className={`flex gap-2 ${sym ? "" : "items-end"}`}>
            <span className={`rounded-lg bg-plate py-2 text-center text-sm font-bold ${sym ? "w-20" : "w-14"}`}>{tx.search}</span>
            <span className={`rounded-lg bg-plate text-center text-sm font-bold ${sym ? "w-20 py-2" : "w-28 py-4"}`}>{tx.suggest}</span>
          </span>
        </div>
      </Stage>
    </div>
  );
}
