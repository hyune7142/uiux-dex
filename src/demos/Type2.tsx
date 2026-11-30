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
const TAB_TEXT = {
  ko: {
    numLocale: "ko-KR",
    item: "상품",
    price: (p: number) => `${p.toLocaleString("ko-KR")}원`,
    legend: "숫자 폭",
    prop: "비례 숫자",
    tab: "고정폭 숫자",
    range: "위 숫자 바꾸기",
    liveTab: (w: number) => `고정폭 숫자: 1111과 8888의 폭이 같아 값이 바뀌어도 자리가 그대로예요(지금 ${w}px).`,
    liveProp: (w: number) => `비례 숫자: 1은 좁고 8은 넓어 값이 바뀌면 폭이 달라져요(지금 ${w}px).`,
  },
  en: {
    numLocale: "en-US",
    item: "Item",
    // 1과 8이 섞인 자리를 그대로 두려고 100으로 나눈 달러(11111 → $111.11)
    price: (p: number) => `$${(p / 100).toFixed(2)}`,
    legend: "Digit width",
    prop: "Proportional digits",
    tab: "Tabular digits",
    range: "Change the number above",
    liveTab: (w: number) => `Tabular digits: 1111 and 8888 are the same width, so nothing shifts when the value changes (now ${w}px).`,
    liveProp: (w: number) => `Proportional digits: 1 is narrow and 8 is wide, so the width changes with the value (now ${w}px).`,
  },
};

export function TabularNumbers({ locale = "ko" }: { locale?: Locale }) {
  const t = TAB_TEXT[locale];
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
          <span ref={ref}>{n.toLocaleString(t.numLocale)}</span>
        </div>
        <table className="w-full text-sm">
          <tbody>
            {PRICES.map((p) => (
              <tr key={p}>
                <td className="py-0.5">{t.item}</td>
                <td className="py-0.5 text-right">{t.price(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={t.legend} value={tab ? "tab" : "prop"} options={[{ value: "prop", label: t.prop }, { value: "tab", label: t.tab }]} onChange={(v) => setTab(v === "tab")} />
        <Range label={t.range} value={n} min={1111} max={9999} step={1111} onChange={setN} />
      </div>
      <Live className="mt-1">
        {tab ? t.liveTab(w) : t.liveProp(w)}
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
const FAMILIES_EN: Record<keyof typeof FAMILIES, { label: string; text: string }> = {
  system: { label: "system-ui", text: "system-ui: the default UI font of this device's operating system — SF on Mac and iPhone, Segoe UI on Windows, and so on. It looks different on other devices." },
  pretendard: { label: "Pretendard (web font)", text: "Web font: the file is downloaded, so it looks the same on every device — the approach this glossary uses." },
};
const SYS_TEXT = {
  ko: { title: "설정 · Settings", items: "알림, 개인정보 보호, 화면 표시 — Notifications, Privacy, Display", legend: "글꼴", note: "MDN: system-ui는 UI를 네이티브 앱처럼 보이게 하려는 것이지 긴 문단용이 아니에요. 플루언트·애플은 플랫폼의 시스템 글꼴을 기본으로 써요." },
  en: { title: "Settings", items: "Notifications, Privacy, Display", legend: "Font", note: "MDN: system-ui is meant to make a UI look like a native app, not for long paragraphs. Fluent and Apple use the platform's system font by default." },
};

export function SystemFont({ locale = "ko" }: { locale?: Locale }) {
  const t = SYS_TEXT[locale];
  const fam = locale === "en" ? FAMILIES_EN : FAMILIES;
  const [f, setF] = useState<keyof typeof FAMILIES>("system");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-1`} style={{ fontFamily: FAMILIES[f].css }}>
        <p className="text-xl font-semibold">{t.title}</p>
        <p className="text-sm">{t.items}</p>
      </div>
      <div className="mt-3">
        <Pills legend={t.legend} value={f} options={Object.entries(fam).map(([value, v]) => ({ value: value as keyof typeof FAMILIES, label: v.label }))} onChange={setF} />
      </div>
      <Live className="mt-2">{fam[f].text}</Live>
      <p className={note}>{t.note}</p>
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

const REM_TEXT = {
  ko: {
    sample: "안녕하세요",
    range: "브라우저 기본 글자 크기 (이 사전의 체험: 흉내)",
    live: (root: number) => (root === 16 ? "기본 16px: 둘이 같아요." : `기본을 ${root}px로 ${root > 16 ? "키우면" : "줄이면"} rem 글자는 ${root}px로 따라가고, px 글자는 16px 그대로예요.`),
    note: "MDN: rem = 루트 요소의 글자 크기, 흔한 기본값 16px은 사용자 설정으로 바뀔 수 있다. 애틀래시안: rem은 사용자가 글자 크기를 바꿀 수 있게 한다.",
  },
  en: {
    sample: "Hello there",
    range: "Browser default font size (simulated in this demo)",
    live: (root: number) => (root === 16 ? "Default 16px: the two are the same." : `${root > 16 ? "Raise" : "Lower"} the default to ${root}px and the rem text follows to ${root}px, while the px text stays at 16px.`),
    note: "MDN: rem = the font size of the root element, and the common default of 16px can change with user settings. Atlassian: rem lets users change the text size.",
  },
};

export function RemFontSize({ locale = "ko" }: { locale?: Locale }) {
  const t = REM_TEXT[locale];
  const [root, setRoot] = useState(16);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} grid grid-cols-2 gap-3`}>
        <div className="rounded-lg bg-surface p-3">
          <p className="text-xs font-bold text-ink-muted">font-size: 16px</p>
          <p className="mt-1 leading-snug" style={{ fontSize: 16 }}>
            {t.sample}
          </p>
        </div>
        <div className="rounded-lg bg-surface p-3">
          <p className="text-xs font-bold text-ink-muted">font-size: 1rem</p>
          <p className="mt-1 leading-snug" style={{ fontSize: root }}>
            {t.sample}
          </p>
        </div>
      </div>
      <div className="mt-3">
        <Range label={t.range} value={root} min={12} max={28} unit="px" onChange={setRoot} />
      </div>
      <Live className="mt-1">{t.live(root)}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 유동 타이포그래피 ───────── */

const FLUID_TEXT = {
  ko: {
    fixed: "중단점 고정",
    vwOnly: "2.5vw만",
    sample: "Aa 가나",
    range: "화면 폭 (이 사전의 체험: 흉내)",
    live: (vp: number, fluid: number, vwOnly: number) =>
      `화면 ${vp}px — clamp(1rem, 0.75rem + 1.5vw, 2rem) = ${fluid}px${fluid === 16 ? "(최솟값에 닿음)" : fluid === 32 ? "(최댓값에 닿음)" : ""}. vw만 쓰면 ${vwOnly}px${vwOnly < 16 ? " — 너무 작아져요" : vwOnly > 32 ? " — 너무 커져요" : ""}.`,
    note: "web.dev: vw만 쓰면 사용자가 글자를 키울 수 없으니 rem을 섞고, clamp()로 최소·최대를 정한다.",
  },
  en: {
    fixed: "Breakpoints",
    vwOnly: "2.5vw only",
    sample: "Aa Bb",
    range: "Screen width (simulated in this demo)",
    live: (vp: number, fluid: number, vwOnly: number) =>
      `Screen ${vp}px — clamp(1rem, 0.75rem + 1.5vw, 2rem) = ${fluid}px${fluid === 16 ? " (hit the minimum)" : fluid === 32 ? " (hit the maximum)" : ""}. With vw alone it's ${vwOnly}px${vwOnly < 16 ? " — too small" : vwOnly > 32 ? " — too big" : ""}.`,
    note: "web.dev: with vw alone the user can't enlarge the text, so mix in rem and set a minimum and maximum with clamp().",
  },
};

export function FluidTypography({ locale = "ko" }: { locale?: Locale }) {
  const t = FLUID_TEXT[locale];
  const [vp, setVp] = useState(800);
  const fixed = vp < 768 ? 16 : 24;
  const vwOnly = Math.round(vp * 0.025 * 10) / 10;
  const fluid = fluidSize(vp);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-2 overflow-hidden`}>
        {[
          { k: t.fixed, v: fixed },
          { k: t.vwOnly, v: vwOnly },
          { k: "clamp()", v: fluid },
        ].map((r) => (
          <div key={r.k} className="flex items-baseline gap-2 whitespace-nowrap">
            <span className="w-20 shrink-0 text-xs font-bold text-ink-muted">{r.k}</span>
            <span className="leading-none font-bold" style={{ fontSize: Math.min(r.v, 40) }}>
              {t.sample}
            </span>
            <span className="text-xs font-semibold tabular-nums">{r.v}px</span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Range label={t.range} value={vp} min={320} max={1600} step={10} unit="px" onChange={setVp} />
      </div>
      <Live className="mt-1">{t.live(vp, fluid, vwOnly)}</Live>
      <code className={code}>{`font-size: clamp(1rem, 0.75rem + 1.5vw, 2rem);`}</code>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 세리프·산세리프 ───────── */

const FACES = {
  serif: { css: "ui-serif, \"Noto Serif KR\", serif", text: "serif: 획 끝에 작은 돌기(세리프)가 있어요 — 한글에서는 명조(바탕) 계열이 이 자리에 와요(이 사전의 설명)." },
  sans: { css: "var(--font-sans)", text: "sans-serif: 획 끝이 밋밋해요(MDN) — 한글에서는 고딕(돋움) 계열(이 사전의 설명)." },
};

const SERIF_TEXT = {
  ko: {
    big: "Aa 한글",
    line: "The quick brown fox · 다람쥐 헌 쳇바퀴에 타고파",
    legend: "일반 글꼴 이름",
    face: { serif: FACES.serif.text, sans: FACES.sans.text },
    note: "NN/g: 고해상도 화면에서는 세리프도 괜찮고, 어느 쪽이 더 읽기 쉬운지 연구는 결론이 나지 않았다. 세리프 모양은 기기에 깔린 글꼴에 따라 달라요.",
  },
  en: {
    big: "Aa Rg",
    line: "The quick brown fox jumps over the lazy dog",
    legend: "Generic font name",
    face: {
      serif: "serif: small projections (serifs) at the ends of strokes — in Korean, the Myeongjo (Batang) family sits here (this dictionary's note).",
      sans: "sans-serif: stroke endings are plain (MDN) — in Korean, the Gothic (Dotum) family (this dictionary's note).",
    },
    note: "NN/g: on high-resolution screens serifs are fine too, and research on which is easier to read is inconclusive. The serif's shape depends on the fonts installed on the device.",
  },
};

export function SerifSansSerif({ locale = "ko" }: { locale?: Locale }) {
  const t = SERIF_TEXT[locale];
  const [f, setF] = useState<keyof typeof FACES>("serif");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage}`} style={{ fontFamily: FACES[f].css }}>
        <p className="text-[56px] leading-none">{t.big}</p>
        <p className="mt-2 text-sm">{t.line}</p>
      </div>
      <div className="mt-3">
        <Pills legend={t.legend} value={f} options={[{ value: "serif", label: "serif" }, { value: "sans", label: "sans-serif" }]} onChange={setF} />
      </div>
      <Live className="mt-2">{t.face[f]}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 고정폭 글꼴 ───────── */

const MONO_TEXT = {
  ko: {
    legend: "글꼴",
    mono: "고정폭 (monospace)",
    prop: "비례 (Pretendard)",
    liveMono: "고정폭: i 열 개와 W 열 개의 줄 끝(|)이 같은 자리에 있어요 — 모든 글자 폭이 같아요.",
    liveProp: "비례: i는 좁고 W는 넓어 줄 끝이 크게 어긋나요 — 본문에는 이쪽이 읽기 좋아요(Butterick).",
  },
  en: {
    legend: "Font",
    mono: "Monospaced (monospace)",
    prop: "Proportional (Pretendard)",
    liveMono: "Monospaced: ten i's and ten W's end (|) at the same spot — every character is the same width.",
    liveProp: "Proportional: i is narrow and W is wide, so the line ends are far apart — this is easier to read for body text (Butterick).",
  },
};

export function MonospacedFont({ locale = "ko" }: { locale?: Locale }) {
  const t = MONO_TEXT[locale];
  const [mono, setMono] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-1 text-[20px] leading-snug`} style={{ fontFamily: mono ? "ui-monospace, Menlo, Consolas, monospace" : "var(--font-sans)" }}>
        <p>iiiiiiiiii|</p>
        <p>WWWWWWWWWW|</p>
        <p>let x = 10;</p>
      </div>
      <div className="mt-3">
        <Pills legend={t.legend} value={mono ? "mono" : "prop"} options={[{ value: "mono", label: t.mono }, { value: "prop", label: t.prop }]} onChange={(v) => setMono(v === "mono")} />
      </div>
      <Live className="mt-2">{mono ? t.liveMono : t.liveProp}</Live>
    </div>
  );
}

/* ───────── 글줄 균형 ───────── */

type Wrap = "wrap" | "balance" | "pretty";

const WRAP_TEXT = {
  ko: {
    headline: "올봄 가장 먼저 꽃이 피는 동네 열 곳을 골라 봤어요",
    wrapLabel: "wrap (기본)",
    unsupported: (w: Wrap) => `이 브라우저는 text-wrap: ${w}를 지원하지 않아 기본 줄 바꿈으로 보여요.`,
    live: {
      wrap: "wrap: 줄이 꽉 찰 때까지 채우고 넘겨요 — 마지막 줄에 짧게 남기 쉬워요.",
      balance: "balance: 줄마다 글자 수를 고르게 나눠요 — 짧은 제목용(MDN: 몇 줄 이하에서만).",
      pretty: "pretty: 느리지만 더 나은 배치로 외톨이 줄을 줄여요 — 본문용.",
    },
    code: (w: Wrap) => `h3 { text-wrap: ${w}; word-break: keep-all; }`,
  },
  en: {
    headline: "We picked the ten neighborhoods where flowers bloom first this spring",
    wrapLabel: "wrap (default)",
    unsupported: (w: Wrap) => `This browser doesn't support text-wrap: ${w}, so you see the default line breaking.`,
    live: {
      wrap: "wrap: fills each line before moving on — the last line often ends up short.",
      balance: "balance: spreads the characters evenly across the lines — for short headings (MDN: only up to a few lines).",
      pretty: "pretty: slower, but a better layout that reduces orphaned last lines — for body text.",
    },
    // word-break: keep-all은 한글 낱말을 지키는 규칙이라 영어 예시에서는 뺀다
    code: (w: Wrap) => `h3 { text-wrap: ${w}; }`,
  },
};

export function TextWrapBalance({ locale = "ko" }: { locale?: Locale }) {
  const t = WRAP_TEXT[locale];
  const [w, setW] = useState<Wrap>("wrap");
  const ok = useSupports(`text-wrap: ${w}`);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage}>
        <h3 className="max-w-[17em] text-[22px] leading-snug font-bold break-keep" style={{ textWrap: w }}>
          {t.headline}
        </h3>
      </div>
      <div className="mt-3">
        <Pills legend="text-wrap" value={w} options={[{ value: "wrap", label: t.wrapLabel }, { value: "balance", label: "balance" }, { value: "pretty", label: "pretty" }]} onChange={setW} />
      </div>
      <Live className="mt-2">
        {!ok ? t.unsupported(w) : t.live[w]}
      </Live>
      <code className={code}>{t.code(w)}</code>
    </div>
  );
}

/* ───────── 드롭 캡 ───────── */

const DROP_TEXT = {
  ko: {
    range: "차지할 줄 수 (initial-letter)",
    live: (lines: number) => `첫 글자 O가 ${lines}줄에 걸쳐 내려앉았어요.`,
    unsupported: "이 브라우저는 initial-letter를 지원하지 않아 첫 글자가 색만 바뀌어 보여요 — MDN: 아직 주요 브라우저 일부에서 동작하지 않는다.",
    note: "예문은 영문이에요 — 드롭 캡은 라틴 문자 조판에서 온 장식이고, 출처들은 한글을 다루지 않아요(이 사전의 설명).",
  },
  en: {
    range: "Lines to span (initial-letter)",
    live: (lines: number) => `The first letter O sinks across ${lines} lines.`,
    unsupported: "This browser doesn't support initial-letter, so the first letter only changes color — MDN: it doesn't work in some major browsers yet.",
    note: "The drop cap is an ornament from Latin typesetting, and the sources don't cover Hangul (this dictionary's note).",
  },
};

export function DropCap({ locale = "ko" }: { locale?: Locale }) {
  const t = DROP_TEXT[locale];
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
        <Range label={t.range} value={lines} min={2} max={4} onChange={setLines} />
      </div>
      <Live className="mt-1">{ok ? t.live(lines) : t.unsupported}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 판독성 ───────── */

const ISSUES = [
  { k: "small" },
  { k: "low" },
  { k: "busy" },
  { k: "thin" },
] as const;

const LEG_TEXT = {
  ko: {
    sample: "오늘 오후 3시부터 5시까지 시스템 점검으로 결제가 잠시 멈춰요. 점검이 끝나면 바로 다시 이용할 수 있어요.",
    legend: "판독성을 해치는 것 (NN/g·애플 HIG)",
    issue: { small: "글자 작게 (11px)", low: "대비 낮게", busy: "무늬 바탕", thin: "가는 굵기 (200)" },
    ok: "17px, 진한 글자, 단색 바탕, 보통 굵기 — 알아보기 쉬워요.",
    bad: (count: number) => `문제 ${count}개 — 글자를 알아보기 어려워졌어요(판독성). 문장은 그대로라 '가독성(문장의 복잡함)'은 바뀌지 않았어요(NN/g의 구분).`,
  },
  en: {
    sample: "Payments will pause from 3 to 5 PM today for system maintenance. You can use them again as soon as it's done.",
    legend: "What hurts legibility (NN/g, Apple HIG)",
    issue: { small: "Small text (11px)", low: "Low contrast", busy: "Patterned background", thin: "Thin weight (200)" },
    ok: "17px, dark text, plain background, regular weight — easy to make out.",
    bad: (count: number) => `${count} ${count === 1 ? "problem" : "problems"} — the letters got harder to make out (legibility). The sentence is the same, so 'readability (how complex the sentence is)' hasn't changed (NN/g's distinction).`,
  },
};

export function Legibility({ locale = "ko" }: { locale?: Locale }) {
  const t = LEG_TEXT[locale];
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
        {t.sample}
      </div>
      <fieldset className="mt-3">
        <legend className="text-sm font-bold">{t.legend}</legend>
        <div className="mt-1 grid grid-cols-2">
          {ISSUES.map((i) => (
            <label key={i.k} className="flex min-h-10 items-center gap-2 text-sm font-semibold">
              <input type="checkbox" checked={on[i.k]} onChange={(e) => setOn({ ...on, [i.k]: e.target.checked })} className="size-4 accent-accent" />
              {t.issue[i.k]}
            </label>
          ))}
        </div>
      </fieldset>
      <Live className="mt-1">{count === 0 ? t.ok : t.bad(count)}</Live>
    </div>
  );
}

/* ───────── 폰트 스택 ───────── */

const STACK_TEXT = {
  ko: {
    sample: "가나다라 ABC 123",
    question: "웹 글꼴이 없을 때 무엇으로 보일까요?",
    stack: "폰트 스택",
    one: "글꼴 하나만",
    fail: "웹 글꼴 불러오기 실패 (이 사전의 체험: 흉내)",
    liveOk: "웹 글꼴이 있어 목록의 첫 글꼴로 보여요.",
    liveStack: "첫 글꼴이 없어 다음 순서(시스템 고딕)로 넘어갔어요 — 모양이 비슷하게 유지돼요.",
    liveOne: "목록에 대체 글꼴이 없어 브라우저 기본 글꼴로 보여요 — MDN: 끝에 일반 글꼴 이름을 꼭 넣는다.",
  },
  en: {
    sample: "Typeface ABC 123",
    question: "What shows when the web font is missing?",
    stack: "Font stack",
    one: "One font only",
    fail: "Web font fails to load (simulated in this demo)",
    liveOk: "The web font is there, so the first font in the list shows.",
    liveStack: "The first font is missing, so it moved on to the next in line (the system sans-serif) — the look stays similar.",
    liveOne: "There's no fallback in the list, so the browser's default font shows — MDN: always end with a generic font name.",
  },
};

export function FontStack({ locale = "ko" }: { locale?: Locale }) {
  const t = STACK_TEXT[locale];
  const [stack, setStack] = useState(true);
  const [fail, setFail] = useState(true);
  // 웹 글꼴 실패 흉내: 없는 글꼴 이름을 맨 앞에 둔다
  const first = fail ? "\"No Such Web Font\"" : "\"Pretendard Variable\", Pretendard";
  const css = stack ? `${first}, -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif` : first;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage} style={{ fontFamily: css }}>
        <p className="text-[22px] leading-snug font-semibold">{t.sample}</p>
        <p className="mt-1 text-sm">{t.question}</p>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend="font-family" value={stack ? "stack" : "one"} options={[{ value: "stack", label: t.stack }, { value: "one", label: t.one }]} onChange={(v) => setStack(v === "stack")} />
        <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} className="size-4 accent-accent" />
          {t.fail}
        </label>
      </div>
      <Live className="mt-1">{!fail ? t.liveOk : stack ? t.liveStack : t.liveOne}</Live>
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

const PAIR_TEXT = {
  ko: {
    title: "주말 브런치 클래스",
    body: "제철 과일로 만드는 세 가지 메뉴를 함께 만들어요.",
    price: "35,000원",
    cta: "신청하기",
    legend: "글꼴 수",
    count: { one: "하나", two: "둘", four: "넷" },
    live: { one: PAIRS.one.text, two: PAIRS.two.text, four: PAIRS.four.text },
  },
  en: {
    title: "Weekend brunch class",
    body: "Make three dishes together with seasonal fruit.",
    price: "$35.00",
    cta: "Sign up",
    legend: "Number of fonts",
    count: { one: "One", two: "Two", four: "Four" },
    live: {
      one: "One font: size and weight alone build the hierarchy — Butterick: mixing is never a requirement.",
      two: "Two (serif heading + sans-serif body): the pair IxDF recommends — Butterick says serif plus sans serif isn't the only pair that works.",
      four: "Four: heading, body, price and button all differ, and it looks cluttered — Butterick: almost none can tolerate four or more.",
    },
  },
};

export function FontPairing({ locale = "ko" }: { locale?: Locale }) {
  const t = PAIR_TEXT[locale];
  const [k, setK] = useState<keyof typeof PAIRS>("two");
  const p = PAIRS[k];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage}>
        <p className="text-[24px] leading-tight font-bold" style={{ fontFamily: p.h }}>
          {t.title}
        </p>
        <p className="mt-1 text-sm" style={{ fontFamily: p.b }}>
          {t.body}
        </p>
        <p className="mt-2 text-lg font-bold" style={{ fontFamily: p.extra ?? p.b }}>
          {t.price}
        </p>
        <span className="mt-2 inline-flex h-9 items-center rounded-lg bg-accent px-3 text-sm font-semibold text-accent-ink" style={{ fontFamily: k === "four" ? "cursive" : p.b }}>
          {t.cta}
        </span>
      </div>
      <div className="mt-3">
        <Pills legend={t.legend} value={k} options={[{ value: "one", label: t.count.one }, { value: "two", label: t.count.two }, { value: "four", label: t.count.four }]} onChange={setK} />
      </div>
      <Live className="mt-2">{t.live[k]}</Live>
    </div>
  );
}

/* ───────── 대문자 글자 (올캡스) ───────── */

type Caps = "none" | "label" | "para";

const CAPS_TEXT = {
  ko: {
    legend: "대문자로",
    opt: { none: "그대로", label: "라벨만", para: "문단까지" },
    spacing: "대문자에 자간 더하기 (0.08em)",
    liveNone: "모두 원래 대소문자예요.",
    liveLabel: (ls: boolean) => `한 줄 미만 라벨만 대문자 — Butterick: 괜찮은 쓰임${ls ? ", 자간도 더했어요" : " — 자간을 더하라고 해요"}.`,
    livePara: "문단 전체가 대문자 — 네모난 윤곽이라 읽기 어려워요(Butterick). MDN: 긴 대문자 글은 난독증이 있는 사람이 읽기 어렵다.",
    note: "한글에는 대소문자가 없어 해당하지 않아요 — 예문은 영문(이 사전의 설명).",
  },
  en: {
    legend: "Capitalize",
    opt: { none: "As written", label: "Label only", para: "Paragraph too" },
    spacing: "Add letter spacing to caps (0.08em)",
    liveNone: "Everything keeps its original case.",
    liveLabel: (ls: boolean) => `Only the label, less than one line, is in caps — Butterick: an acceptable use${ls ? ", with letter spacing added" : " — he says to add letter spacing"}.`,
    livePara: "The whole paragraph is in caps — the rectangular outline makes it hard to read (Butterick). MDN: long all-caps text is hard to read for people with dyslexia.",
    note: "Hangul has no upper and lower case, so this doesn't apply to Korean (this dictionary's note).",
  },
};

export function AllCaps({ locale = "ko" }: { locale?: Locale }) {
  const t = CAPS_TEXT[locale];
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
        <Pills legend={t.legend} value={c} options={[{ value: "none", label: t.opt.none }, { value: "label", label: t.opt.label }, { value: "para", label: t.opt.para }]} onChange={setC} />
        <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={ls} onChange={(e) => setLs(e.target.checked)} className="size-4 accent-accent" />
          {t.spacing}
        </label>
      </div>
      <Live className="mt-1">
        {c === "none" ? t.liveNone : c === "label" ? t.liveLabel(ls) : t.livePara}
      </Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}
