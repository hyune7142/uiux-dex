"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { Range } from "./Color";
import { Live, Pills } from "./ux";
import { panel } from "./ui";

// T-13 묶음 4: 타이포그래피 2. 값을 바꾸면 글자가 바로 바뀌고, 지금 상태를 글(role=status)로도 알린다.
// 브라우저가 지원하는지에 따라 달라지는 것(initial-letter 등)은 CSS.supports로 확인해 그대로 알린다.

const note = "mt-2 text-xs text-ink-muted";
const code = "mt-2 block overflow-x-auto rounded-lg bg-plate px-3 py-2 font-mono text-xs whitespace-pre text-ink";
const stage = "rounded-xl bg-canvas p-4 text-ink";

/** clamp(최소, 기준rem + vw, 최대)를 화면 폭(px)과 기본 글자 크기(px)로 계산한 글자 크기(px, 소수 첫째 자리) */
export function fluidSize(viewport: number, rootPx = 16, min = 1, base = 0.75, vw = 1.5, max = 2) {
  const preferred = base * rootPx + (vw / 100) * viewport;
  return Math.round(Math.min(max * rootPx, Math.max(min * rootPx, preferred)) * 10) / 10;
}

const supports = (css: string) => typeof CSS !== "undefined" && CSS.supports(css);
const noSubscribe = () => () => {};
/** 브라우저가 CSS를 지원하는지 — 서버에서는 지원한다고 보고(첫 그림), 브라우저에서 실제 값으로 */
function useSupports(...css: string[]) {
  return useSyncExternalStore(noSubscribe, () => css.some(supports), () => true);
}

/* ───────── 고정폭 숫자 ───────── */

const PRICES = [11111, 8888, 104, 71710];

export function TabularNumbers() {
  const [tab, setTab] = useState(false);
  const [n, setN] = useState(1111);
  const ref = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    if (ref.current) setW(Math.round(ref.current.getBoundingClientRect().width));
  }, [n, tab]);
  const num: CSSProperties = { fontVariantNumeric: tab ? "tabular-nums" : "proportional-nums" };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-3`} style={num}>
        <div className="text-[40px] leading-none font-bold">
          <span ref={ref}>{n.toLocaleString("ko-KR")}</span>
        </div>
        <table className="w-full text-sm">
          <tbody>
            {PRICES.map((p) => (
              <tr key={p}>
                <td className="py-0.5">상품</td>
                <td className="py-0.5 text-right">{p.toLocaleString("ko-KR")}원</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend="숫자 폭" value={tab ? "tab" : "prop"} options={[{ value: "prop", label: "비례 숫자" }, { value: "tab", label: "고정폭 숫자" }]} onChange={(v) => setTab(v === "tab")} />
        <Range label="위 숫자 바꾸기" value={n} min={1111} max={9999} step={1111} onChange={setN} />
      </div>
      <Live className="mt-1">
        {tab ? `고정폭 숫자: 1111과 8888의 폭이 같아 값이 바뀌어도 자리가 그대로예요(지금 ${w}px).` : `비례 숫자: 1은 좁고 8은 넓어 값이 바뀌면 폭이 달라져요(지금 ${w}px).`}
      </Live>
      <code className={code}>{`font-variant-numeric: ${tab ? "tabular-nums" : "proportional-nums"};`}</code>
    </div>
  );
}

/* ───────── 시스템 글꼴 ───────── */

const FAMILIES = {
  system: { label: "system-ui", css: "system-ui, sans-serif", text: "system-ui: 이 기기 운영체제의 기본 UI 글꼴이에요 — 맥·아이폰은 SF, 윈도우는 Segoe UI 등. 다른 기기에서 보면 모양이 달라요." },
  pretendard: { label: "Pretendard (웹 글꼴)", css: "var(--font-sans)", text: "웹 글꼴: 파일을 내려받아 어느 기기에서나 같은 모양이에요 — 이 사전이 쓰는 방식." },
};

export function SystemFont() {
  const [f, setF] = useState<keyof typeof FAMILIES>("system");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-1`} style={{ fontFamily: FAMILIES[f].css }}>
        <p className="text-xl font-semibold">설정 · Settings</p>
        <p className="text-sm">알림, 개인정보 보호, 화면 표시 — Notifications, Privacy, Display</p>
      </div>
      <div className="mt-3">
        <Pills legend="글꼴" value={f} options={Object.entries(FAMILIES).map(([value, v]) => ({ value: value as keyof typeof FAMILIES, label: v.label }))} onChange={setF} />
      </div>
      <Live className="mt-2">{FAMILIES[f].text}</Live>
      <p className={note}>MDN: system-ui는 UI를 네이티브 앱처럼 보이게 하려는 것이지 긴 문단용이 아니에요. 플루언트·애플은 플랫폼의 시스템 글꼴을 기본으로 써요.</p>
    </div>
  );
}

/* ───────── 베이스라인·수직 리듬 ───────── */

const BASELINE_TEXT = {
  ko: {
    title: "봄 소식",
    p1: "올해 벚꽃은 평년보다 사흘 빨리 핀다고 해요. 지역별 예상 날짜를 확인하세요.",
    p2: "주말에는 사람이 많으니 평일 아침을 추천해요.",
    legend: "세로 값",
    aligned: "8px 배수로 맞춤",
    adhoc: "제각각",
    showGrid: "8px 줄 보기",
    liveOn: (h: number, p: number, g1: number, g2: number) => `행간 ${h}·${p}px, 문단 사이 ${g1}·${g2}px — 모두 8의 배수라 글줄이 줄 격자에 고르게 서요.`,
    liveOff: (h: number, p: number, g1: number, g2: number) => `행간 ${h}·${p}px, 문단 사이 ${g1}·${g2}px — 값이 제각각이라 아래로 갈수록 글줄이 격자에서 어긋나요.`,
    note: "GOV.UK는 행간을 5px의 배수로, 플루언트는 베이스라인 그리드로 수직 리듬을 만들어요. 8px은 이 체험의 예시 단위.",
  },
  en: {
    title: "Spring news",
    p1: "Cherry blossoms are expected to bloom three days earlier than usual this year. Check the expected dates for your area.",
    p2: "Weekends get crowded, so we recommend a weekday morning.",
    legend: "Vertical values",
    aligned: "Aligned to 8px multiples",
    adhoc: "Ad hoc",
    showGrid: "Show 8px lines",
    liveOn: (h: number, p: number, g1: number, g2: number) => `Line heights ${h}·${p}px, paragraph gaps ${g1}·${g2}px — all multiples of 8, so the lines sit evenly on the grid.`,
    liveOff: (h: number, p: number, g1: number, g2: number) => `Line heights ${h}·${p}px, paragraph gaps ${g1}·${g2}px — the values are ad hoc, so lines drift off the grid further down.`,
    note: "GOV.UK sets line heights in multiples of 5px, and Fluent uses a baseline grid to build vertical rhythm. 8px is this demo's example unit.",
  },
};

export function BaselineGrid({ locale = "ko" }: { locale?: Locale }) {
  const t = BASELINE_TEXT[locale];
  const [on, setOn] = useState(true);
  const [grid, setGrid] = useState(true);
  // 맞춤: 모든 세로 값이 8의 배수 / 제각각: 아무 값
  const v = on ? { h: 32, gap1: 8, p: 24, gap2: 16 } : { h: 29, gap1: 5, p: 21, gap2: 13 };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div
        aria-hidden="true"
        className="rounded-xl bg-canvas p-4 text-ink"
        style={grid ? { backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 7px, color-mix(in srgb, var(--accent) 25%, transparent) 7px 8px)", backgroundPosition: "0 16px" } : undefined}
      >
        <p className="text-[24px] font-bold" style={{ lineHeight: `${v.h}px` }}>
          {t.title}
        </p>
        <p className="text-[16px]" style={{ lineHeight: `${v.p}px`, marginTop: v.gap1 }}>
          {t.p1}
        </p>
        <p className="text-[16px]" style={{ lineHeight: `${v.p}px`, marginTop: v.gap2 }}>
          {t.p2}
        </p>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={t.legend} value={on ? "on" : "off"} options={[{ value: "on", label: t.aligned }, { value: "off", label: t.adhoc }]} onChange={(x) => setOn(x === "on")} />
        <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} className="size-4 accent-accent" />
          {t.showGrid}
        </label>
      </div>
      <Live className="mt-1">{(on ? t.liveOn : t.liveOff)(v.h, v.p, v.gap1, v.gap2)}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 상대 단위 글자 크기 ───────── */

export function RemFontSize() {
  const [root, setRoot] = useState(16);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} grid grid-cols-2 gap-3`}>
        <div className="rounded-lg bg-surface p-3">
          <p className="text-xs font-bold text-ink-muted">font-size: 16px</p>
          <p className="mt-1 leading-snug" style={{ fontSize: 16 }}>
            안녕하세요
          </p>
        </div>
        <div className="rounded-lg bg-surface p-3">
          <p className="text-xs font-bold text-ink-muted">font-size: 1rem</p>
          <p className="mt-1 leading-snug" style={{ fontSize: root }}>
            안녕하세요
          </p>
        </div>
      </div>
      <div className="mt-3">
        <Range label="브라우저 기본 글자 크기 (이 사전의 체험: 흉내)" value={root} min={12} max={28} unit="px" onChange={setRoot} />
      </div>
      <Live className="mt-1">{root === 16 ? "기본 16px: 둘이 같아요." : `기본을 ${root}px로 ${root > 16 ? "키우면" : "줄이면"} rem 글자는 ${root}px로 따라가고, px 글자는 16px 그대로예요.`}</Live>
      <p className={note}>MDN: rem = 루트 요소의 글자 크기, 흔한 기본값 16px은 사용자 설정으로 바뀔 수 있다. 애틀래시안: rem은 사용자가 글자 크기를 바꿀 수 있게 한다.</p>
    </div>
  );
}

/* ───────── 유동 타이포그래피 ───────── */

export function FluidTypography() {
  const [vp, setVp] = useState(800);
  const fixed = vp < 768 ? 16 : 24;
  const vwOnly = Math.round(vp * 0.025 * 10) / 10;
  const fluid = fluidSize(vp);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-2 overflow-hidden`}>
        {[
          { k: "중단점 고정", v: fixed },
          { k: "2.5vw만", v: vwOnly },
          { k: "clamp()", v: fluid },
        ].map((r) => (
          <div key={r.k} className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="w-20 shrink-0 text-xs font-bold text-ink-muted">{r.k}</span>
            <span className="leading-none font-bold" style={{ fontSize: Math.min(r.v, 40) }}>
              Aa 가나
            </span>
            <span className="text-xs font-semibold tabular-nums">{r.v}px</span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Range label="화면 폭 (이 사전의 체험: 흉내)" value={vp} min={320} max={1600} step={10} unit="px" onChange={setVp} />
      </div>
      <Live className="mt-1">
        화면 {vp}px — clamp(1rem, 0.75rem + 1.5vw, 2rem) = {fluid}px{fluid === 16 ? "(최솟값에 닿음)" : fluid === 32 ? "(최댓값에 닿음)" : ""}. vw만 쓰면 {vwOnly}px{vwOnly < 16 ? " — 너무 작아져요" : vwOnly > 32 ? " — 너무 커져요" : ""}.
      </Live>
      <code className={code}>{`font-size: clamp(1rem, 0.75rem + 1.5vw, 2rem);`}</code>
      <p className={note}>web.dev: vw만 쓰면 사용자가 글자를 키울 수 없으니 rem을 섞고, clamp()로 최소·최대를 정한다.</p>
    </div>
  );
}

/* ───────── 세리프·산세리프 ───────── */

const FACES = {
  serif: { css: "ui-serif, \"Noto Serif KR\", serif", text: "serif: 획 끝에 작은 돌기(세리프)가 있어요 — 한글에서는 명조(바탕) 계열이 이 자리에 와요(이 사전의 설명)." },
  sans: { css: "var(--font-sans)", text: "sans-serif: 획 끝이 밋밋해요(MDN) — 한글에서는 고딕(돋움) 계열(이 사전의 설명)." },
};

export function SerifSansSerif() {
  const [f, setF] = useState<keyof typeof FACES>("serif");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage}`} style={{ fontFamily: FACES[f].css }}>
        <p className="text-[56px] leading-none">Aa 한글</p>
        <p className="mt-2 text-sm">The quick brown fox · 다람쥐 헌 쳇바퀴에 타고파</p>
      </div>
      <div className="mt-3">
        <Pills legend="일반 글꼴 이름" value={f} options={[{ value: "serif", label: "serif" }, { value: "sans", label: "sans-serif" }]} onChange={setF} />
      </div>
      <Live className="mt-2">{FACES[f].text}</Live>
      <p className={note}>NN/g: 고해상도 화면에서는 세리프도 괜찮고, 어느 쪽이 더 읽기 쉬운지 연구는 결론이 나지 않았다. 세리프 모양은 기기에 깔린 글꼴에 따라 달라요.</p>
    </div>
  );
}

/* ───────── 고정폭 글꼴 ───────── */

export function MonospacedFont() {
  const [mono, setMono] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-1 text-[20px] leading-snug`} style={{ fontFamily: mono ? "ui-monospace, Menlo, Consolas, monospace" : "var(--font-sans)" }}>
        <p>iiiiiiiiii|</p>
        <p>WWWWWWWWWW|</p>
        <p>let x = 10;</p>
      </div>
      <div className="mt-3">
        <Pills legend="글꼴" value={mono ? "mono" : "prop"} options={[{ value: "mono", label: "고정폭 (monospace)" }, { value: "prop", label: "비례 (Pretendard)" }]} onChange={(v) => setMono(v === "mono")} />
      </div>
      <Live className="mt-2">{mono ? "고정폭: i 열 개와 W 열 개의 줄 끝(|)이 같은 자리에 있어요 — 모든 글자 폭이 같아요." : "비례: i는 좁고 W는 넓어 줄 끝이 크게 어긋나요 — 본문에는 이쪽이 읽기 좋아요(Butterick)."}</Live>
    </div>
  );
}

/* ───────── 글줄 균형 ───────── */

type Wrap = "wrap" | "balance" | "pretty";

export function TextWrapBalance() {
  const [w, setW] = useState<Wrap>("wrap");
  const ok = useSupports(`text-wrap: ${w}`);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage}>
        <h3 className="max-w-[17em] text-[22px] leading-snug font-bold break-keep" style={{ textWrap: w }}>
          올봄 가장 먼저 꽃이 피는 동네 열 곳을 골라 봤어요
        </h3>
      </div>
      <div className="mt-3">
        <Pills legend="text-wrap" value={w} options={[{ value: "wrap", label: "wrap (기본)" }, { value: "balance", label: "balance" }, { value: "pretty", label: "pretty" }]} onChange={setW} />
      </div>
      <Live className="mt-2">
        {!ok ? `이 브라우저는 text-wrap: ${w}를 지원하지 않아 기본 줄 바꿈으로 보여요.` : w === "wrap" ? "wrap: 줄이 꽉 찰 때까지 채우고 넘겨요 — 마지막 줄에 짧게 남기 쉬워요." : w === "balance" ? "balance: 줄마다 글자 수를 고르게 나눠요 — 짧은 제목용(MDN: 몇 줄 이하에서만)." : "pretty: 느리지만 더 나은 배치로 외톨이 줄을 줄여요 — 본문용."}
      </Live>
      <code className={code}>{`h3 { text-wrap: ${w}; word-break: keep-all; }`}</code>
    </div>
  );
}

/* ───────── 드롭 캡 ───────── */

export function DropCap() {
  const [lines, setLines] = useState(3);
  const ok = useSupports("initial-letter: 3", "-webkit-initial-letter: 3");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <style>{`.dc-demo::first-letter { initial-letter: ${lines}; -webkit-initial-letter: ${lines}; font-weight: 800; color: var(--accent); margin-right: 0.12em; }`}</style>
      <div aria-hidden="true" className={stage}>
        <p className="dc-demo text-[15px] leading-relaxed">
          Once upon a time, in a small town by the sea, a baker opened her shop before sunrise every morning. The smell of fresh bread drifted down the street and woke the whole neighborhood.
        </p>
      </div>
      <div className="mt-3">
        <Range label="차지할 줄 수 (initial-letter)" value={lines} min={2} max={4} onChange={setLines} />
      </div>
      <Live className="mt-1">{ok ? `첫 글자 O가 ${lines}줄에 걸쳐 내려앉았어요.` : "이 브라우저는 initial-letter를 지원하지 않아 첫 글자가 색만 바뀌어 보여요 — MDN: 아직 주요 브라우저 일부에서 동작하지 않는다."}</Live>
      <p className={note}>예문은 영문이에요 — 드롭 캡은 라틴 문자 조판에서 온 장식이고, 출처들은 한글을 다루지 않아요(이 사전의 설명).</p>
    </div>
  );
}

/* ───────── 판독성 ───────── */

const ISSUES = [
  { k: "small", label: "글자 작게 (11px)" },
  { k: "low", label: "대비 낮게" },
  { k: "busy", label: "무늬 바탕" },
  { k: "thin", label: "가는 굵기 (200)" },
] as const;

export function Legibility() {
  const [on, setOn] = useState<Record<string, boolean>>({ small: false, low: false, busy: false, thin: false });
  const count = Object.values(on).filter(Boolean).length;
  const style: CSSProperties = {
    fontSize: on.small ? 11 : 17,
    color: on.low ? "#a8a8b0" : "#1d1d1f",
    fontWeight: on.thin ? 200 : 400,
    backgroundColor: "#ffffff",
    backgroundImage: on.busy ? "repeating-linear-gradient(45deg, #d9e4ff 0 6px, #fff3c4 6px 12px)" : undefined,
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="rounded-xl p-4 leading-relaxed" style={style}>
        오늘 오후 3시부터 5시까지 시스템 점검으로 결제가 잠시 멈춰요. 점검이 끝나면 바로 다시 이용할 수 있어요.
      </div>
      <fieldset className="mt-3">
        <legend className="text-sm font-bold">판독성을 해치는 것 (NN/g·애플 HIG)</legend>
        <div className="mt-1 grid grid-cols-2">
          {ISSUES.map((i) => (
            <label key={i.k} className="flex min-h-10 items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={on[i.k]} onChange={(e) => setOn({ ...on, [i.k]: e.target.checked })} className="size-4 accent-accent" />
              {i.label}
            </label>
          ))}
        </div>
      </fieldset>
      <Live className="mt-1">{count === 0 ? "17px, 진한 글자, 단색 바탕, 보통 굵기 — 알아보기 쉬워요." : `문제 ${count}개 — 글자를 알아보기 어려워졌어요(판독성). 문장은 그대로라 '가독성(문장의 복잡함)'은 바뀌지 않았어요(NN/g의 구분).`}</Live>
    </div>
  );
}

/* ───────── 폰트 스택 ───────── */

export function FontStack() {
  const [stack, setStack] = useState(true);
  const [fail, setFail] = useState(true);
  // 웹 글꼴 실패 흉내: 없는 글꼴 이름을 맨 앞에 둔다
  const first = fail ? "\"No Such Web Font\"" : "\"Pretendard Variable\", Pretendard";
  const css = stack ? `${first}, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif` : first;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage} style={{ fontFamily: css }}>
        <p className="text-[22px] leading-snug font-semibold">가나다라 ABC 123</p>
        <p className="mt-1 text-sm">웹 글꼴이 없을 때 무엇으로 보일까요?</p>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend="font-family" value={stack ? "stack" : "one"} options={[{ value: "stack", label: "폰트 스택" }, { value: "one", label: "글꼴 하나만" }]} onChange={(v) => setStack(v === "stack")} />
        <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} className="size-4 accent-accent" />
          웹 글꼴 불러오기 실패 (이 사전의 체험: 흉내)
        </label>
      </div>
      <Live className="mt-1">{!fail ? "웹 글꼴이 있어 목록의 첫 글꼴로 보여요." : stack ? "첫 글꼴이 없어 다음 순서(시스템 고딕)로 넘어갔어요 — 모양이 비슷하게 유지돼요." : "목록에 대체 글꼴이 없어 브라우저 기본 글꼴로 보여요 — MDN: 끝에 일반 글꼴 이름을 꼭 넣는다."}</Live>
      <code className={code}>{`font-family: ${css};`}</code>
    </div>
  );
}

/* ───────── 글꼴 조합 ───────── */

const PAIRS = {
  one: { h: "var(--font-sans)", b: "var(--font-sans)", extra: null, text: "글꼴 하나: 크기·굵기 차이만으로 위계를 만들어요 — Butterick: 섞기는 필수가 아니다." },
  two: { h: "ui-serif, \"Noto Serif KR\", serif", b: "var(--font-sans)", extra: null, text: "두 개(제목 세리프 + 본문 산세리프): IxDF가 권하는 짝 — Butterick은 세리프+산세리프만 되는 건 아니라고 해요." },
  four: { h: "ui-serif, serif", b: "var(--font-sans)", extra: "ui-monospace, monospace", text: "네 개: 제목·본문·가격·버튼이 다 달라 어수선해요 — Butterick: 넷 이상은 거의 못 견딘다." },
};

export function FontPairing() {
  const [k, setK] = useState<keyof typeof PAIRS>("two");
  const p = PAIRS[k];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage}>
        <p className="text-[24px] leading-tight font-bold" style={{ fontFamily: p.h }}>
          주말 브런치 클래스
        </p>
        <p className="mt-1 text-sm" style={{ fontFamily: p.b }}>
          제철 과일로 만드는 세 가지 메뉴를 함께 만들어요.
        </p>
        <p className="mt-2 text-lg font-bold" style={{ fontFamily: p.extra ?? p.b }}>
          35,000원
        </p>
        <span className="mt-2 inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-semibold text-accent-ink" style={{ fontFamily: k === "four" ? "cursive" : p.b }}>
          신청하기
        </span>
      </div>
      <div className="mt-3">
        <Pills legend="글꼴 수" value={k} options={[{ value: "one", label: "하나" }, { value: "two", label: "둘" }, { value: "four", label: "넷" }]} onChange={setK} />
      </div>
      <Live className="mt-2">{p.text}</Live>
    </div>
  );
}

/* ───────── 대문자 글자 (올캡스) ───────── */

type Caps = "none" | "label" | "para";

export function AllCaps() {
  const [c, setC] = useState<Caps>("label");
  const [ls, setLs] = useState(true);
  const lab: CSSProperties = c !== "none" ? { textTransform: "uppercase", letterSpacing: ls ? "0.08em" : 0 } : {};
  const para: CSSProperties = c === "para" ? { textTransform: "uppercase", letterSpacing: ls ? "0.08em" : 0 } : {};
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage}>
        <span className="text-xs font-bold text-accent" style={lab}>
          New arrival
        </span>
        <p className="mt-1 text-sm leading-relaxed" style={para}>
          Our spring collection is here. Light jackets, soft knits and easy trousers for warmer days.
        </p>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend="대문자로" value={c} options={[{ value: "none", label: "그대로" }, { value: "label", label: "라벨만" }, { value: "para", label: "문단까지" }]} onChange={setC} />
        <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={ls} onChange={(e) => setLs(e.target.checked)} className="size-4 accent-accent" />
          대문자에 자간 더하기 (0.08em)
        </label>
      </div>
      <Live className="mt-1">
        {c === "none" ? "모두 원래 대소문자예요." : c === "label" ? `한 줄 미만 라벨만 대문자 — Butterick: 괜찮은 쓰임${ls ? ", 자간도 더했어요" : " — 자간을 더하라고 해요"}.` : "문단 전체가 대문자 — 네모난 윤곽이라 읽기 어려워요(Butterick). MDN: 긴 대문자 글은 난독증이 있는 사람이 읽기 어렵다."}
      </Live>
      <p className={note}>한글에는 대소문자가 없어 해당하지 않아요 — 예문은 영문(이 사전의 설명).</p>
    </div>
  );
}
