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

export function Proximity() {
  const [mode, setMode] = useState<"even" | "cols" | "rows">("even");
  const [mixed, setMixed] = useState(false);
  const wide = 42;
  const gap = 10;
  const result =
    mode === "even"
      ? `간격이 모두 ${gap}px로 같아 12개가 한 덩어리로 보이기 쉬워요.`
      : mode === "cols"
        ? `가운데 세로 틈(${wide}px)이 다른 틈(${gap}px)보다 넓어, 왼쪽 6개·오른쪽 6개 두 묶음으로 보이기 쉬워요.`
        : `줄 사이(${wide}px)가 점 사이(${gap}px)보다 넓어, 가로 4개씩 세 묶음으로 보이기 쉬워요.`;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="간격"
        value={mode}
        options={[
          { value: "even", label: "고르게" },
          { value: "cols", label: "가운데 세로 틈" },
          { value: "rows", label: "줄 사이 넓게" },
        ]}
        onChange={setMode}
      />
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={mixed} onChange={(e) => setMixed(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        모양(원·네모) 섞기
      </label>
      <Stage
        caption="점 3줄 × 4칸"
        result={
          <>
            {result}
            {mixed && mode !== "even" && " 모양이 섞여도 묶음은 간격대로예요 — 근접성은 모양의 유사성을 이길 수 있어요(NN/g)."}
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
        묶음 안 간격 {gap}px · 묶음 사이 간격 {mode === "even" ? `${gap}px (같음)` : `${wide}px`}
      </p>
    </div>
  );
}

/* ───────── 유사성 ───────── */

type SimMode = "none" | "color" | "shape" | "size";
const SIM_TEXT: Record<SimMode, string> = {
  none: "모두 같아 12개가 한 덩어리로 보이기 쉬워요.",
  color: "색: 파랑인 1·3번째 줄과 파랑이 아닌 2번째 줄이 갈려 가로줄로 보이기 쉬워요. 떨어져 있는 1·3번째 줄도 같은 무리로 보여요.",
  shape: "모양: 원 칸과 네모 칸이 번갈아, 가로줄이 아니라 세로 4줄로 보이기 쉬워요(NN/g 그림과 같은 배치).",
  size: "크기: 큰 점 칸과 작은 점 칸이 번갈아, 세로줄로 갈려 보이기 쉬워요.",
};

export function Similarity() {
  const [mode, setMode] = useState<SimMode>("none");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="같게 할 성질"
        value={mode}
        options={[
          { value: "none", label: "없음" },
          { value: "color", label: "색" },
          { value: "shape", label: "모양" },
          { value: "size", label: "크기" },
        ]}
        onChange={setMode}
      />
      <Stage caption="점 3줄 × 4칸 — 간격은 모두 같아요" result={SIM_TEXT[mode]}>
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

export function CommonRegion() {
  const [region, setRegion] = useState<"none" | "border" | "fill">("none");
  // 점 4개: 가운데 둘이 가장 가깝다(18px), 바깥 틈은 36px
  const xs = [0, 56, 94, 150];
  const box = (from: number, to: number) => ({ left: xs[from] - 6, width: xs[to] + 20 - xs[from] + 12 });
  const text =
    region === "none"
      ? "가운데 두 점이 가장 가까워(18px) 한 쌍으로 보이기 쉬워요 — 근접성."
      : `${region === "border" ? "테두리가" : "바탕색이"} 가운데 두 점을 갈라, 거리는 그대로인데 바깥 점과 짝지은 두 쌍으로 보이기 쉬워요 — 공통 영역은 근접성을 이길 수 있어요(NN/g).`;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="영역"
        value={region}
        options={[
          { value: "none", label: "없음" },
          { value: "border", label: "테두리" },
          { value: "fill", label: "바탕색" },
        ]}
        onChange={setRegion}
      />
      <Stage caption="점 4개 — 점 사이 거리는 바꾸지 않아요" result={text}>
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

export function UniformConnectedness() {
  const [lines, setLines] = useState(false);
  const shapes: Shape[] = ["circle", "circle", "square", "square", "circle", "circle"];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="잇는 선"
        value={lines ? "on" : "off"}
        options={[
          { value: "off", label: "없음" },
          { value: "on", label: "다른 모양끼리 잇기" },
        ]}
        onChange={(v) => setLines(v === "on")}
      />
      <Stage
        caption="점 6개 — 간격은 모두 같아요"
        result={
          lines
            ? "2·3번째, 4·5번째를 선으로 이었어요. 원과 네모로 모양이 달라도 이어진 둘씩 묶여 보이기 쉬워요 — 연결성은 작은 차이를 뒤집을 만큼 강해요(NN/g)."
            : "선이 없으면 같은 모양 둘씩(원 둘·네모 둘·원 둘) 묶여 보이기 쉬워요 — 유사성."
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

export function Pragnanz() {
  const [split, setSplit] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="같은 선을 읽는 법"
        value={split ? "pieces" : "whole"}
        options={[
          { value: "whole", label: "보이는 그대로" },
          { value: "pieces", label: "조각으로 나눠 보기" },
        ]}
        onChange={(v) => setSplit(v === "pieces")}
      />
      <Stage
        caption="겹친 선 그림"
        result={
          split
            ? "같은 선을 초승달 둘과 가운데 렌즈 하나로도 나눌 수 있어요. 하지만 이건 더 복잡한 해석이에요 — IxDF는 오륜기를 C자·렌즈 조각이 아니라 고리로 본다고 설명해요."
            : "원 두 개가 겹쳤다고 보기 쉬워요 — 가장 단순한 해석이에요(프래그넌츠)."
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

const GAPS = [
  { value: 0, label: "없음", text: "선이 닫힌 원과 네모예요." },
  { value: 6, label: "조금", text: "선이 끊겨도 원과 네모로 메워 보기 쉬워요." },
  { value: 13, label: "많이", text: "빈틈이 커도 아직 원과 네모로 메워 보기 쉬워요." },
  { value: 21, label: "아주 많이", text: "남은 조각이 너무 적어요 — 정보가 너무 적으면 빈칸을 메우기 어렵다(NN/g)." },
];
const PEEKS = {
  none: { w: "100%", text: "카드가 상자에 딱 맞아 옆에 더 있다는 단서가 없어요 — 완결 착각이 생길 수 있어요(NN/g)." },
  part: { w: "68%", text: "다음 카드가 한 장의 40% 정도 걸쳐 보여, 옆에 더 있다는 신호가 돼요(NN/g)." },
  sliver: { w: "94%", text: "걸친 조각이 너무 작아 놓치기 쉬워요(NN/g)." },
};

export function Closure() {
  const [gap, setGap] = useState(6);
  const [peek, setPeek] = useState<keyof typeof PEEKS>("part");
  const g = GAPS.find((x) => x.value === gap)!;
  // 4조각 + 4빈틈 = 100. 원은 3·6·9·12시, 네모는 변 가운데에 빈틈이 오게 민다
  const dash = { strokeDasharray: `${25 - gap} ${gap}`, strokeDashoffset: -gap / 2 };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills legend="선의 빈틈" value={gap} options={GAPS} onChange={setGap} />
      <Stage caption="끊긴 선으로 그린 원과 네모" result={g.text}>
        <svg viewBox="0 0 200 90" className="h-24 w-full max-w-60">
          <circle cx={50} cy={45} r={36} pathLength={100} className="fill-none stroke-ink" strokeWidth={4} style={dash} />
          <rect x={114} y={9} width={72} height={72} pathLength={100} className="fill-none stroke-ink" strokeWidth={4} style={{ ...dash, strokeDashoffset: 12.5 - gap / 2 }} />
        </svg>
      </Stage>

      <div className="mt-5">
        <Pills
          legend="캐러셀의 다음 카드"
          value={peek}
          options={[
            { value: "none", label: "안 보이게" },
            { value: "part", label: "40% 걸치게" },
            { value: "sliver", label: "끝만 살짝" },
          ]}
          onChange={setPeek}
        />
        <Stage caption="가로로 넘기는 카드 줄(모형)" result={PEEKS[peek].text}>
          {/* 넘기는 줄: 뒤 카드는 일부러 상자 밖으로 나가 잘린다 */}
          <div data-peek className="flex w-full max-w-72 gap-2 overflow-hidden">
            {["추천 1", "추천 2", "추천 3"].map((t) => (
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
  none: { cls: "", text: "뒤 화면이 그대로라 창과 뒤가 같은 밝기예요 — 무엇이 앞인지 덜 또렷해요." },
  dim: { cls: "bg-black/45", text: "뒤를 어둡게 덮어 창이 전경으로 또렷해졌어요(The Decision Lab)." },
  blur: { cls: "backdrop-blur-[3px] bg-black/10", text: "뒤를 흐리게 해 창이 전경으로 또렷해졌어요(The Decision Lab)." },
};

export function FigureGround() {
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
        legend="창 뒤 화면"
        value={scrim}
        options={[
          { value: "none", label: "그대로" },
          { value: "dim", label: "어둡게" },
          { value: "blur", label: "흐리게" },
        ]}
        onChange={setScrim}
      />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">작은 화면 모형 — 창은 이 상자 안에서만 떠요</figcaption>
        <div className="relative mt-2 overflow-hidden rounded-xl border border-line bg-surface" onKeyDown={(e) => e.key === "Escape" && open && setOpen(false)}>
          <div inert={open} className="p-4">
            <p className="font-bold">장바구니</p>
            <p className="mt-1 text-sm text-ink-muted">무선 이어폰 1개 · 89,000원</p>
            <div aria-hidden="true" className="mt-3 space-y-2">
              <div className="h-3 w-4/5 rounded bg-plate" />
              <div className="h-3 w-3/5 rounded bg-plate" />
            </div>
            <button ref={opener} type="button" className={`${primaryBtn} mt-4`} onClick={() => setOpen(true)}>
              주문하기
            </button>
          </div>
          {open && (
            <div className={`absolute inset-0 flex items-center justify-center p-4 ${SCRIMS[scrim].cls}`}>
              <div role="group" aria-labelledby={`${id}-t`} className="w-full max-w-64 rounded-2xl bg-surface p-4 shadow-xl ring-1 ring-line">
                <h4 id={`${id}-t`} ref={title} tabIndex={-1} className="font-bold outline-none">
                  주문을 확정할까요? (체험)
                </h4>
                <p className="mt-1 text-sm text-ink-muted">실제 주문은 되지 않아요. Esc로도 닫혀요.</p>
                <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setOpen(false)}>
                  닫기
                </button>
              </div>
            </div>
          )}
        </div>
        <Live className="mt-2">{open ? SCRIMS[scrim].text : "주문하기를 누르면 창이 떠요. 뒤 화면을 어떻게 둘지 골라 비교해 보세요."}</Live>
      </figure>
    </div>
  );
}

/* ───────── 연속성 ───────── */

// 두 직선이 X자로 엇갈린다: A는 (20,20)→(180,100), B는 (20,100)→(180,20). 점은 x 20px마다
const XS = [20, 40, 60, 80, 100, 120, 140, 160, 180];
const MENU = ["홈", "소식", "상품", "문의", "내 정보"];

export function Continuity() {
  const [paint, setPaint] = useState<"none" | "lines" | "v">("none");
  const [menu, setMenu] = useState<"line" | "jagged">("line");
  const color = (line: "A" | "B", x: number) =>
    x === 100 || paint === "none" ? "fill-ink" : paint === "lines" ? (line === "A" ? "fill-accent" : "fill-ink-muted") : x < 100 ? "fill-accent" : "fill-ink-muted";
  const text = {
    none: "엇갈린 점들이 매끄럽게 이어지는 두 직선(X)으로 보이기 쉬워요 — 가운데서 꺾이는 두 꺾쇠(> <)보다요.",
    lines: "두 직선으로 칠했어요(파랑·회색). 눈은 이렇게 가장 매끄러운 길을 따라가요(IxDF).",
    v: "가운데서 꺾이는 두 꺾쇠(> <)로 칠했어요. 이렇게 나눌 수도 있지만 길이 갑자기 꺾여 덜 자연스러워요.",
  }[paint];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="점 칠하기"
        value={paint}
        options={[
          { value: "none", label: "칠하지 않기" },
          { value: "lines", label: "두 직선으로" },
          { value: "v", label: "꺾쇠 둘로" },
        ]}
        onChange={setPaint}
      />
      <Stage caption="엇갈린 두 줄의 점" result={text}>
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
          legend="메뉴 줄"
          value={menu}
          options={[
            { value: "line", label: "한 줄 정렬" },
            { value: "jagged", label: "들쭉날쭉" },
          ]}
          onChange={setMenu}
        />
        <Stage
          caption="가로 메뉴 모형"
          result={
            menu === "line"
              ? "한 줄로 늘어서 눈이 왼쪽에서 오른쪽으로 이어서 훑어요(The Decision Lab — 한 줄 내비게이션)."
              : "높이가 들쭉날쭉해 이어지는 선이 끊겼어요(이 사전의 체험)."
          }
        >
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm font-bold">
            {MENU.map((m, i) => (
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
const GROUP_LABEL = { even: "2·4·5·7번", left: "1~4번" };

export function CommonFate() {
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
      ? `${GROUP_LABEL[group]} 점에만 같은 방향 화살표를 달았어요. 움직이지 않아도 화살표 같은 단서로 한 무리로 보일 수 있어요(IxDF).`
      : playing
        ? `${GROUP_LABEL[group]} 점이 같이 오르내려, 가만있는 나머지와 따로 한 무리로 보이기 쉬워요(NN/g).`
        : "모두 멈춰 있어 8개가 한 줄로 보여요. '움직이기'를 눌러 보세요.";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="같이 움직일 점"
        value={group}
        options={[
          { value: "even", label: GROUP_LABEL.even },
          { value: "left", label: GROUP_LABEL.left },
        ]}
        onChange={setGroup}
      />
      <div className="mt-3">
        <Pills
          legend="보여 주는 방법"
          value={shown}
          options={[
            { value: "motion", label: "움직임" },
            { value: "arrows", label: "화살표(멈춘 그림)" },
          ]}
          onChange={(v) => {
            setView(v);
            setPlaying(false);
          }}
        />
      </div>
      {reduced && <p className="mt-2 text-sm text-ink-muted">{"움직임 줄이기 설정이 켜져 있어 멈춘 그림으로 먼저 보여 드려요. '움직임'을 고르고 버튼을 누를 때만 움직여요."}</p>}
      {shown === "motion" && (
        <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setPlaying(!playing)}>
          {playing ? "멈춤" : "움직이기"}
        </button>
      )}
      <Stage caption="점 8개 — 번호는 왼쪽부터" result={text}>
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

export function Symmetry() {
  const [sym, setSym] = useState(true);
  const [axis, setAxis] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="배치"
        value={sym ? "sym" : "skew"}
        options={[
          { value: "sym", label: "대칭" },
          { value: "skew", label: "한쪽으로 쏠림" },
        ]}
        onChange={(v) => setSym(v === "sym")}
      />
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={axis} onChange={(e) => setAxis(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        가운데 축 보이기
      </label>
      <Stage
        caption="검색 서비스 첫 화면 모형"
        result={
          sym
            ? "제목·검색창·두 버튼이 가운데 축에 맞춰 양쪽이 거울처럼 같아, 한 묶음으로 균형 있게 보이기 쉬워요(IxDF — 구글 첫 화면은 거의 대칭)."
            : "요소가 왼쪽으로 몰리고 크기도 제각각이라 한쪽으로 기울어 보여요. 대칭이 아니어도 크기가 다른 요소를 가상의 중심에 맞추면 균형을 잡을 수 있어요(IxDF)."
        }
      >
        <div className={`relative flex w-full max-w-72 flex-col gap-3 py-2 ${sym ? "items-center" : "items-start"}`}>
          {axis && <span className="absolute inset-y-0 left-1/2 w-0 border-l-2 border-dashed border-accent" />}
          <span className={`font-black ${sym ? "text-2xl" : "text-xl"}`}>찾기</span>
          <span className={`h-9 rounded-full border-2 border-ink-muted ${sym ? "w-56" : "w-40"}`} />
          <span className={`flex gap-2 ${sym ? "" : "items-end"}`}>
            <span className={`rounded-lg bg-plate py-2 text-center text-sm font-bold ${sym ? "w-20" : "w-14"}`}>검색</span>
            <span className={`rounded-lg bg-plate text-center text-sm font-bold ${sym ? "w-20 py-2" : "w-28 py-4"}`}>추천</span>
          </span>
        </div>
      </Stage>
    </div>
  );
}
