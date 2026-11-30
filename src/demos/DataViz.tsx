"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { ChartFrame, ChartSvg, fs, keyHint, keyHintEn, M, MONTHS, MONTHS_EN, PH, PW, SIGNUPS, SIGNUPS_EN, seriesColor, seriesTable, W, H, XY, type Series } from "./chartKit";
import { bins, boxStats, fmt, sliceDice } from "./chartMath";
import { Seg } from "./Layouts";
import { Select } from "./MotionMore";

// T-18 묶음 1 차트 종류 조작 UI. 차트는 SVG로 직접 그린다(외부 차트 라이브러리 없음). 데이터는 모두 지어낸 예시다.

export function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-accent" />
      {label}
    </label>
  );
}

export const Status = ({ children }: { children: ReactNode }) => (
  <p role="status" className="min-h-5 text-sm text-ink-muted">
    {children}
  </p>
);

/** 표시 여러 개를 ←/→(그리고 ↑/↓)로 옮기는 묶음. 고른 표시는 tabIndex 0. */
export function useRoving(n: number, start = 0) {
  const [sel, setSel] = useState(start);
  const onKeyDown = (e: KeyboardEvent<SVGSVGElement | HTMLElement>) => {
    const next = { ArrowRight: sel + 1, ArrowDown: sel + 1, ArrowLeft: sel - 1, ArrowUp: sel - 1, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = Math.max(0, Math.min(n - 1, next));
    setSel(i);
    (e.currentTarget.querySelector(`[data-i="${i}"]`) as HTMLElement | null)?.focus();
  };
  const item = (i: number) => ({ "data-i": i, tabIndex: sel === i ? 0 : -1, onFocus: () => setSel(i), onClick: () => setSel(i), role: "img" as const });
  return { sel, setSel, onKeyDown, item };
}

// 삼각함수 결과는 서버·브라우저에서 끝자리가 달라질 수 있어 둘째 자리로 맞춘다(하이드레이션 불일치 방지)
const r2 = (n: number) => Math.round(n * 100) / 100;

/** 고른 표시 둘레의 초점 테두리(SVG 요소는 outline이 브라우저마다 달라 직접 그린다) */
const focusCls = "outline-none [&:focus-visible]:stroke-[var(--ink)] [&:focus-visible]:stroke-2";

/* ───────── 막대 차트 ───────── */

// 영어판(T-20) 공용: 같은 데이터, 보이는 글자만 바꾼다
const sigOf = (locale: Locale) => (locale === "en" ? SIGNUPS_EN : SIGNUPS);
const monOf = (locale: Locale) => (locale === "en" ? MONTHS_EN : MONTHS);
const hintOf = (locale: Locale) => (locale === "en" ? keyHintEn : keyHint);
const SIG_SUB = { ko: "2026년 1~6월 · 단위 명", en: "Jan–Jun 2026 · Unit: sign-ups" };

const BAR_TEXT = {
  ko: {
    msg: {
      none: "그룹(묶음) 막대: 같은 달 안에서 채널끼리 길이를 비교해요.",
      stack: "누적 막대: 막대 전체 길이가 달의 합계예요. 가운데 조각끼리는 바닥이 달라 비교하기 어려워요.",
      percent: "100% 누적 막대: 모든 막대 길이가 같고, 합계 대신 채널별 비율을 비교해요.",
    },
    title: "채널별 월 가입자",
    dir: "방향",
    dirs: ["세로", "가로"],
    multi: "여러 계열",
    modes: ["그룹", "누적", "100% 누적"],
    labels: "막대에 값 표시",
    label: (h: boolean) => `채널별 월 가입자 ${h ? "가로" : "세로"} 막대 차트`,
    zero: "막대는 0에서 시작해요.",
  },
  en: {
    msg: {
      none: "Grouped bars: compare channels side by side within the same month.",
      stack: "Stacked bars: the full bar is the month's total. Middle segments start from different baselines, so they're hard to compare.",
      percent: "100% stacked bars: every bar is the same length, so you compare each channel's share instead of totals.",
    },
    title: "Monthly sign-ups by channel",
    dir: "Direction",
    dirs: ["Vertical", "Horizontal"],
    multi: "Multiple series",
    modes: ["Grouped", "Stacked", "100% stacked"],
    labels: "Show values on bars",
    label: (h: boolean) => `Monthly sign-ups by channel, ${h ? "horizontal" : "vertical"} bar chart`,
    zero: "Bars start at zero.",
  },
};

export function BarChart({ locale = "ko" }: { locale?: Locale }) {
  const x = BAR_TEXT[locale];
  const [dir, setDir] = useState<"v" | "h">("v");
  const [mode, setMode] = useState<"none" | "stack" | "percent">("none");
  const [labels, setLabels] = useState(false);
  const msg = x.msg[mode];
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={SIG_SUB[locale]}
      table={seriesTable(sigOf(locale), monOf(locale), locale)}
      hint={hintOf(locale)}
      controls={
        <>
          <Seg legend={x.dir} options={[["v", x.dirs[0]], ["h", x.dirs[1]]]} value={dir} onChange={setDir} />
          <Seg legend={x.multi} options={[["none", x.modes[0]], ["stack", x.modes[1]], ["percent", x.modes[2]]]} value={mode} onChange={setMode} />
          <Check label={x.labels} checked={labels} onChange={setLabels} />
        </>
      }
    >
      <XY locale={locale} kind="bar" series={sigOf(locale)} stack={mode} horizontal={dir === "h"} dataLabels={labels} label={x.label(dir === "h")} />
      <Status>{`${msg} ${x.zero}`}</Status>
    </ChartFrame>
  );
}

/* ───────── 선 차트 ───────── */

const LINE_TEXT = {
  ko: {
    title: "채널별 월 가입자 추이",
    same: "같은 데이터를",
    kinds: ["선", "막대", "영역"],
    markers: "데이터 점 표시",
    step: "계단형 선",
    gap: "웹 4월 값 빠짐",
    label: (k: string) => `채널별 월 가입자 ${k === "line" ? "선" : k === "bar" ? "막대" : "영역"} 차트`,
    gapLine: "빈 달은 잇지 않고 선을 끊어요 — 없는 값을 지어내지 않아요.",
    line: "선의 기울기로 달마다 늘고 줄어든 정도를 봐요.",
    bar: "같은 값을 막대로: 달마다 크기를 비교하기는 쉽지만 흐름은 선보다 덜 보여요.",
    area: "같은 값을 영역으로: 겹친 영역은 뒤쪽 계열이 가려져요. 쌓지 않는 데이터는 선이 나아요(클라우드스케이프).",
  },
  en: {
    title: "Monthly sign-ups by channel over time",
    same: "Same data as",
    kinds: ["Line", "Bar", "Area"],
    markers: "Show data points",
    step: "Step line",
    gap: "Web's April value missing",
    label: (k: string) => `Monthly sign-ups by channel, ${k} chart`,
    gapLine: "An empty month breaks the line instead of joining it — no made-up values.",
    line: "The slope of the line shows how much each month went up or down.",
    bar: "The same values as bars: easy to compare each month's size, but the trend shows less than with a line.",
    area: "The same values as areas: overlapping areas hide the series behind them. For data that doesn't stack, a line is better (Cloudscape).",
  },
};

export function LineChart({ locale = "ko" }: { locale?: Locale }) {
  const x = LINE_TEXT[locale];
  const [kind, setKind] = useState<"line" | "bar" | "area">("line");
  const [markers, setMarkers] = useState(true);
  const [step, setStep] = useState(false);
  const [gap, setGap] = useState(false);
  const data: Series[] = gap ? sigOf(locale).map((s, i) => (i === 0 ? { ...s, values: s.values.map((v, ci) => (ci === 3 ? null : v)) } : s)) : sigOf(locale);
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={SIG_SUB[locale]}
      table={seriesTable(data, monOf(locale), locale)}
      hint={hintOf(locale)}
      controls={
        <>
          <Seg legend={x.same} options={[["line", x.kinds[0]], ["bar", x.kinds[1]], ["area", x.kinds[2]]]} value={kind} onChange={setKind} />
          <Check label={x.markers} checked={markers} onChange={setMarkers} />
          <Check label={x.step} checked={step} onChange={setStep} />
          <Check label={x.gap} checked={gap} onChange={setGap} />
        </>
      }
    >
      <XY locale={locale} kind={kind} series={data} markers={markers} step={step} stack="none" tooltip="axis" label={x.label(kind)} />
      <Status>
        {kind === "line" && (gap ? x.gapLine : x.line)}
        {kind === "bar" && x.bar}
        {kind === "area" && x.area}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 영역 차트 ───────── */

const AREA_TEXT = {
  ko: {
    title: "채널별 월 가입자 — 전체와 구성",
    view: "보기",
    modes: ["누적 영역", "겹친 영역", "선만"],
    label: (m: string) => `채널별 월 가입자 ${m === "stack" ? "누적 영역" : m === "none" ? "겹친 영역" : "선"} 차트`,
    stack: "누적 영역: 맨 위 선이 전체 합계, 띠 두께가 채널 몫이에요. 가운데 띠의 변화는 읽기 어려워요.",
    none: "겹친 영역: 각 영역이 0부터 칠해져 서로 가려요. 계열이 둘보다 많으면 권하지 않아요(머티리얼).",
    line: "채움을 빼면 선 차트 — 쌓지 않는 데이터는 이쪽이 맞아요.",
  },
  en: {
    title: "Monthly sign-ups by channel — total and makeup",
    view: "View",
    modes: ["Stacked area", "Overlapping area", "Lines only"],
    label: (m: string) => `Monthly sign-ups by channel, ${m === "stack" ? "stacked area" : m === "none" ? "overlapping area" : "line"} chart`,
    stack: "Stacked area: the top line is the overall total, and each band's thickness is a channel's share. Changes in the middle bands are hard to read.",
    none: "Overlapping area: each area is filled from zero, so they hide each other. Not recommended for more than two series (Material).",
    line: "Remove the fill and it's a line chart — the right choice for data that doesn't stack.",
  },
};

export function AreaChart({ locale = "ko" }: { locale?: Locale }) {
  const x = AREA_TEXT[locale];
  const [mode, setMode] = useState<"stack" | "none" | "line">("stack");
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={SIG_SUB[locale]}
      table={seriesTable(sigOf(locale), monOf(locale), locale)}
      hint={hintOf(locale)}
      controls={<Seg legend={x.view} options={[["stack", x.modes[0]], ["none", x.modes[1]], ["line", x.modes[2]]]} value={mode} onChange={setMode} />}
    >
      <XY locale={locale} kind={mode === "line" ? "line" : "area"} series={sigOf(locale)} stack={mode === "stack" ? "stack" : "none"} markers={false} tooltip="axis" label={x.label(mode)} />
      <Status>
        {mode === "stack" && x.stack}
        {mode === "none" && x.none}
        {mode === "line" && x.line}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 원·도넛 차트 ───────── */

const SHARE3 = [
  { name: "웹", en: "Web", value: 180 },
  { name: "앱", en: "App", value: 165 },
  { name: "매장", en: "Store", value: 70 },
];
const SHARE7 = [
  { name: "웹", en: "Web", value: 180 },
  { name: "앱", en: "App", value: 165 },
  { name: "매장", en: "Store", value: 70 },
  { name: "전화", en: "Phone", value: 40 },
  { name: "제휴", en: "Partners", value: 35 },
  { name: "이벤트", en: "Events", value: 30 },
  { name: "기타", en: "Other", value: 25 },
];
const SLICE_COLORS = ["var(--c1)", "var(--c2)", "var(--c3)", "#8b5cf6", "#a16207", "#be185d", "#6b7280"];

function arc(cx: number, cy: number, r: number, ri: number, a0: number, a1: number) {
  const p = (r0: number, a: number) => `${r2(cx + r0 * Math.sin(a))} ${r2(cy - r0 * Math.cos(a))}`;
  const big = a1 - a0 > Math.PI ? 1 : 0;
  return ri > 0
    ? `M${p(r, a0)} A${r} ${r} 0 ${big} 1 ${p(r, a1)} L${p(ri, a1)} A${ri} ${ri} 0 ${big} 0 ${p(ri, a0)} Z`
    : `M${cx} ${cy} L${p(r, a0)} A${r} ${r} 0 ${big} 1 ${p(r, a1)} Z`;
}

const PIE_TEXT = {
  ko: {
    title: "6월 가입 경로",
    sub: (t: number) => `전체 ${fmt(t)}명`,
    head: ["경로", "가입자(명)", "비율(%)"],
    hint: "조각에 Tab, ←/→로 다른 조각을 골라요.",
    shape: "모양",
    shapes: ["원", "도넛"],
    count: "조각 수",
    counts: ["3개", "7개"],
    label: (d: boolean) => `6월 가입 경로 ${d ? "도넛" : "원"} 차트`,
    slice: (n: string, v: number, p: number) => `${n} ${fmt(v)}명, 전체의 ${p}%`,
    center: "전체 가입자",
    sel: (n: string, v: number, p: number) => `${n} ${fmt(v)}명 · ${p}%`,
    many: "조각이 7개면 작은 조각끼리 크기를 견주기 어려워요 — 조각은 5개 이하로(GSS·클라우드스케이프), 많으면 막대 차트.",
    donut: "도넛: 가운데를 비워 합계 같은 요약 숫자를 넣어요.",
    pie: "원: 전체 하나를 나눈 몫을 보여요.",
  },
  en: {
    title: "June sign-ups by source",
    sub: (t: number) => `${fmt(t)} sign-ups in total`,
    head: ["Source", "Sign-ups", "Share (%)"],
    hint: "Tab to a slice, then use ←/→ to pick another slice.",
    shape: "Shape",
    shapes: ["Pie", "Donut"],
    count: "Slices",
    counts: ["3", "7"],
    label: (d: boolean) => `June sign-ups by source, ${d ? "donut" : "pie"} chart`,
    slice: (n: string, v: number, p: number) => `${n} ${fmt(v)} sign-ups, ${p}% of total`,
    center: "Total sign-ups",
    sel: (n: string, v: number, p: number) => `${n} ${fmt(v)} sign-ups · ${p}%`,
    many: "With 7 slices, the small ones are hard to compare — keep it to 5 or fewer (GSS, Cloudscape), and use a bar chart for more.",
    donut: "Donut: the empty center holds a summary number such as the total.",
    pie: "Pie: shows the shares of one whole.",
  },
};

export function PieChart({ locale = "ko" }: { locale?: Locale }) {
  const x = PIE_TEXT[locale];
  const [donut, setDonut] = useState<"pie" | "donut">("donut");
  const [many, setMany] = useState<"3" | "7">("3");
  const data = (many === "3" ? SHARE3 : SHARE7).map((d) => (locale === "en" ? { ...d, name: d.en } : d));
  const total = data.reduce((a, b) => a + b.value, 0);
  const r = useRoving(data.length);
  const before = (i: number) => data.slice(0, i).reduce((a, b) => a + b.value, 0);
  const slices = data.map((d, i) => ({ ...d, i, a0: (before(i) / total) * Math.PI * 2, a1: (before(i + 1) / total) * Math.PI * 2, pct: Math.round((d.value / total) * 100) }));
  const sel = slices[Math.min(r.sel, slices.length - 1)];
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={x.sub(total)}
      table={{ head: x.head, rows: slices.map((s) => [s.name, s.value, s.pct]) }}
      hint={x.hint}
      controls={
        <>
          <Seg legend={x.shape} options={[["pie", x.shapes[0]], ["donut", x.shapes[1]]]} value={donut} onChange={setDonut} />
          <Seg legend={x.count} options={[["3", x.counts[0]], ["7", x.counts[1]]]} value={many} onChange={(v) => (setMany(v), r.setSel(0))} />
        </>
      }
    >
      <div className="flex flex-wrap items-center gap-4">
        <ChartSvg viewBox="0 0 200 200" className="w-48 shrink-0" role="group" aria-label={x.label(donut === "donut")} onKeyDown={r.onKeyDown}>
          {slices.map((s) => (
            <path
              key={s.name}
              d={arc(100, 100, 90, donut === "donut" ? 55 : 0, s.a0, s.a1)}
              fill={SLICE_COLORS[s.i]}
              stroke="var(--surface)"
              strokeWidth={2}
              aria-label={x.slice(s.name, s.value, s.pct)}
              {...r.item(s.i)}
              opacity={r.sel === s.i ? 1 : 0.85}
              className={`cursor-pointer ${focusCls}`}
            />
          ))}
          {donut === "donut" && (
            <g aria-hidden="true">
              <text x={100} y={96} textAnchor="middle" style={fs(22)} fontWeight={800} fill="var(--ink)">
                {fmt(total)}
              </text>
              <text x={100} y={116} textAnchor="middle" fontSize={11} fill="var(--ink-muted)">
                {x.center}
              </text>
            </g>
          )}
        </ChartSvg>
        <ul aria-hidden="true" className="space-y-0.5 text-sm">
          {slices.map((s) => (
            <li key={s.name} className={`flex items-center gap-1.5 ${r.sel === s.i ? "font-bold" : ""}`}>
              <span className="inline-block size-3 rounded-sm" style={{ background: SLICE_COLORS[s.i] }} />
              {s.name} {s.pct}%
            </li>
          ))}
        </ul>
      </div>
      <p aria-hidden="true" className="mt-2 text-sm font-semibold">
        {x.sel(sel.name, sel.value, sel.pct)}
      </p>
      <Status>{many === "7" ? x.many : donut === "donut" ? x.donut : x.pie}</Status>
    </ChartFrame>
  );
}

/* ───────── 산점도 ───────── */

const ADS = [
  { name: "1주", cost: 20, signups: 48, order: 3.1 },
  { name: "2주", cost: 35, signups: 70, order: 2.4 },
  { name: "3주", cost: 50, signups: 96, order: 3.6 },
  { name: "4주", cost: 28, signups: 61, order: 1.8 },
  { name: "5주", cost: 64, signups: 110, order: 2.9 },
  { name: "6주", cost: 72, signups: 132, order: 4.2 },
  { name: "7주", cost: 44, signups: 68, order: 2.2 },
  { name: "8주", cost: 90, signups: 150, order: 3.3 },
  { name: "9주", cost: 58, signups: 140, order: 4.8 },
];

// 영어판 금액: 만 원 → 1/1000 달러(20만 원 → $200)
const SCATTER_TEXT = {
  ko: {
    week: (n: string) => n,
    title: "주별 광고비와 가입자",
    sub: "9주 · 점 하나가 한 주",
    head: ["주", "광고비(만 원)", "가입자(명)", "객단가(만 원)"],
    money: (v: number) => v,
    hint: "점에 Tab, ←/→로 광고비 순서대로 옮겨요.",
    bubble: "버블: 크기 = 객단가",
    trend: "추세선",
    label: (b: boolean) => `주별 광고비와 가입자 ${b ? "버블 차트" : "산점도"}`,
    yTitle: "가입자(명)",
    xTitle: "광고비(만 원)",
    point: (n: string, c: number, s: number, o: number | null) => `${n}: 광고비 ${c}만 원, 가입자 ${s}명${o != null ? `, 객단가 ${o}만 원` : ""}`,
    sel: (n: string, c: number, s: number, o: number | null) => `${n}: 광고비 ${c}만 원 → 가입자 ${s}명${o != null ? ` · 객단가 ${o}만 원` : ""}`,
    sBubble: "버블 차트: 가로·세로 위치에 두 값, 원 넓이에 세 번째 값. 넓이는 반지름이 아니라 넓이로 맞춰요.",
    sTrend: "추세선: 점들이 오른쪽 위로 모여 광고비와 가입자가 함께 느는 관계(상관)가 보여요. 인과는 아니에요.",
    sNone: "점을 잇지 않아요 — 두 값의 관계와 튀는 점(9주)을 봐요.",
  },
  en: {
    week: (n: string) => `Week ${parseInt(n)}`,
    title: "Weekly ad spend and sign-ups",
    sub: "9 weeks · one dot per week",
    head: ["Week", "Ad spend ($)", "Sign-ups", "Avg. order ($)"],
    money: (v: number) => v * 10,
    hint: "Tab to a dot, then use ←/→ to move in order of ad spend.",
    bubble: "Bubble: size = avg. order",
    trend: "Trend line",
    label: (b: boolean) => `Weekly ad spend and sign-ups ${b ? "bubble chart" : "scatter plot"}`,
    yTitle: "Sign-ups",
    xTitle: "Ad spend ($)",
    point: (n: string, c: number, s: number, o: number | null) => `${n}: ad spend $${c * 10}, ${s} sign-ups${o != null ? `, avg. order $${o * 10}` : ""}`,
    sel: (n: string, c: number, s: number, o: number | null) => `${n}: ad spend $${c * 10} → ${s} sign-ups${o != null ? ` · avg. order $${o * 10}` : ""}`,
    sBubble: "Bubble chart: two values in the horizontal and vertical position, a third in the circle's area. Scale by area, not radius.",
    sTrend: "Trend line: the dots gather toward the upper right, showing ad spend and sign-ups rise together (correlation). That's not causation.",
    sNone: "The dots aren't joined — look at how the two values relate and at the outlier (week 9).",
  },
};

export function ScatterPlot({ locale = "ko" }: { locale?: Locale }) {
  const x0 = SCATTER_TEXT[locale];
  const [bubble, setBubble] = useState(false);
  const [trend, setTrend] = useState(false);
  const pts = [...ADS].sort((a, b) => a.cost - b.cost).map((p) => ({ ...p, name: x0.week(p.name) }));
  const r = useRoving(pts.length);
  const x = (v: number) => M.l + (v / 100) * PW;
  const y = (v: number) => M.t + PH - (v / 160) * PH;
  // 가장 잘 맞는 직선(최소제곱) — 이 사전의 계산
  const n = pts.length;
  const mx = pts.reduce((a, p) => a + p.cost, 0) / n;
  const my = pts.reduce((a, p) => a + p.signups, 0) / n;
  const slope = pts.reduce((a, p) => a + (p.cost - mx) * (p.signups - my), 0) / pts.reduce((a, p) => a + (p.cost - mx) ** 2, 0);
  const at = (c: number) => my + slope * (c - mx);
  const s = pts[r.sel];
  return (
    <ChartFrame
      locale={locale}
      title={x0.title}
      subtitle={x0.sub}
      table={{ head: x0.head, rows: pts.map((p) => [p.name, x0.money(p.cost), p.signups, x0.money(p.order)]) }}
      hint={x0.hint}
      controls={
        <>
          <Check label={x0.bubble} checked={bubble} onChange={setBubble} />
          <Check label={x0.trend} checked={trend} onChange={setTrend} />
        </>
      }
    >
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={x0.label(bubble)} onKeyDown={r.onKeyDown}>
        <g aria-hidden="true" fontSize={10} fill="var(--ink-muted)">
          {[0, 40, 80, 120, 160].map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + PW} y1={y(t)} y2={y(t)} stroke="var(--line)" />
              <text x={M.l - 6} y={y(t) + 3} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          {[0, 25, 50, 75, 100].map((t) => (
            <text key={t} x={x(t)} y={M.t + PH + 14} textAnchor="middle">
              {x0.money(t)}
            </text>
          ))}
          <text x={M.l} y={8} fontWeight={700}>
            {x0.yTitle}
          </text>
          <text x={M.l + PW} y={H - 2} textAnchor="end" fontWeight={700}>
            {x0.xTitle}
          </text>
        </g>
        {trend && <line data-trend x1={x(10)} x2={x(95)} y1={y(at(10))} y2={y(at(95))} stroke="var(--ink-muted)" strokeDasharray="4 3" aria-hidden="true" />}
        {pts.map((p, i) => (
          <circle
            key={p.name}
            cx={x(p.cost)}
            cy={y(p.signups)}
            // 버블 넓이가 값에 비례하도록 반지름은 제곱근(DVC)
            r={bubble ? Math.sqrt(p.order) * 6 : 5}
            fill="var(--c1)"
            fillOpacity={bubble ? 0.5 : 0.9}
            stroke="var(--c1)"
            aria-label={x0.point(p.name, p.cost, p.signups, bubble ? p.order : null)}
            {...r.item(i)}
            className={`cursor-pointer ${focusCls}`}
          />
        ))}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {x0.sel(s.name, s.cost, s.signups, bubble ? s.order : null)}
      </p>
      <Status>{bubble ? x0.sBubble : trend ? x0.sTrend : x0.sNone}</Status>
    </ChartFrame>
  );
}

/* ───────── 콤보 차트 ───────── */

const RATE = [2.1, 2.4, 2.6, 2.5, 3.0, 3.4];

const COMBO_TEXT = {
  ko: {
    title: "월 가입자(막대)와 전환율(선)",
    sub: "2026년 1~6월",
    head: ["월", "가입자(명)", "전환율(%)"],
    hint: "달에 Tab, ←/→로 다른 달을 골라요.",
    axis: "세로축",
    axes: ["이중 축", "한 축"],
    label: "월 가입자 막대와 전환율 선을 함께 그린 콤보 차트",
    bar: (m: string, t: number, r: number) => `${m} 가입자 ${t}명, 전환율 ${r}%`,
    sel: (m: string, t: number, r: number) => `${m}: 가입자 ${fmt(t)}명 · 전환율 ${r}%`,
    dual: "이중 축: 단위가 다른 두 값을 오른쪽 축으로 함께 그려요. 두 축의 눈금을 어떻게 잡느냐에 따라 선이 막대를 '앞지르는' 것처럼 보여 오해를 낳기 쉬워요 — GSS·ONS는 되도록 쓰지 말라고 해요.",
    one: "한 축: 전환율(%)이 가입자(명) 눈금에 눌려 바닥에 붙어요. 단위가 다르면 차트를 둘로 나누는 것도 방법이에요.",
  },
  en: {
    title: "Monthly sign-ups (bars) and conversion rate (line)",
    sub: "Jan–Jun 2026",
    head: ["Month", "Sign-ups", "Conversion (%)"],
    hint: "Tab to a month, then use ←/→ to pick another month.",
    axis: "Vertical axis",
    axes: ["Dual axis", "Single axis"],
    label: "Combo chart with monthly sign-up bars and a conversion rate line",
    bar: (m: string, t: number, r: number) => `${m}: ${t} sign-ups, ${r}% conversion`,
    sel: (m: string, t: number, r: number) => `${m}: ${fmt(t)} sign-ups · ${r}% conversion`,
    dual: "Dual axis: two values with different units share the chart via a right-hand axis. How you set the two scales can make the line seem to 'overtake' the bars, which easily misleads — GSS and ONS advise avoiding it where possible.",
    one: "Single axis: the conversion rate (%) gets squashed flat against the sign-up scale. When units differ, splitting into two charts is another option.",
  },
};

export function ComboChart({ locale = "ko" }: { locale?: Locale }) {
  const x = COMBO_TEXT[locale];
  const months = monOf(locale);
  const [dual, setDual] = useState(true);
  const totals = MONTHS.map((_, ci) => SIGNUPS.reduce((a, s) => a + (s.values[ci] ?? 0), 0));
  const r = useRoving(MONTHS.length);
  const band = PW / MONTHS.length;
  const cx = (ci: number) => M.l + band * (ci + 0.5);
  const yL = (v: number) => M.t + PH - (v / 450) * PH;
  const yR = (v: number) => M.t + PH - (dual ? (v / 4) * PH : (v / 450) * PH);
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={x.sub}
      table={{ head: x.head, rows: months.map((m, i) => [m, totals[i], RATE[i]]) }}
      hint={x.hint}
      controls={<Seg legend={x.axis} options={[["dual", x.axes[0]], ["one", x.axes[1]]]} value={dual ? "dual" : "one"} onChange={(v) => setDual(v === "dual")} />}
    >
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={x.label} onKeyDown={r.onKeyDown}>
        <g aria-hidden="true" fontSize={10} fill="var(--ink-muted)">
          {[0, 150, 300, 450].map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + PW} y1={yL(t)} y2={yL(t)} stroke="var(--line)" />
              <text x={M.l - 6} y={yL(t) + 3} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          {dual &&
            [0, 1, 2, 3, 4].map((t) => (
              <text key={t} x={M.l + PW + 4} y={yR(t) + 3} fill="var(--c2)">
                {t}%
              </text>
            ))}
          {months.map((m, ci) => (
            <text key={m} x={cx(ci)} y={M.t + PH + 14} textAnchor="middle">
              {m}
            </text>
          ))}
        </g>
        {totals.map((t, ci) => (
          <rect key={ci} x={cx(ci) - band * 0.3} y={yL(t)} width={band * 0.6} height={M.t + PH - yL(t)} rx={2} fill="var(--c1)" opacity={r.sel === ci ? 1 : 0.7} aria-label={x.bar(months[ci], t, RATE[ci])} {...r.item(ci)} className={`cursor-pointer ${focusCls}`} />
        ))}
        <path d={RATE.map((v, ci) => `${ci ? "L" : "M"}${cx(ci)} ${yR(v)}`).join(" ")} fill="none" stroke="var(--c2)" strokeWidth={2.5} aria-hidden="true" data-rate />
        {RATE.map((v, ci) => (
          <circle key={ci} cx={cx(ci)} cy={yR(v)} r={3.5} fill="var(--c2)" aria-hidden="true" />
        ))}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {x.sel(months[r.sel], totals[r.sel], RATE[r.sel])}
      </p>
      <Status>{dual ? x.dual : x.one}</Status>
    </ChartFrame>
  );
}

/* ───────── 히트맵 ───────── */

const DAYS = ["월", "화", "수", "목", "금", "토", "일"];
const SLOTS = ["0시", "4시", "8시", "12시", "16시", "20시"];
const HEAT = DAYS.map((_, d) => SLOTS.map((_, s) => Math.round(([2, 1, 6, 9, 8, 5][s] + (d >= 5 ? [1, 1, -3, 2, 3, 4][s] : 0) + ((d + s) % 3)) * 4)));

const HEAT_TEXT = {
  ko: {
    days: DAYS,
    slots: SLOTS,
    title: "요일·시간대별 접속 수",
    sub: "한 칸 = 4시간 · 단위 백 명",
    day: "요일",
    hint: "칸에 Tab, ←/→로 시간대, ↑/↓로 요일을 옮겨요.",
    legend: "색 범례",
    label: "요일·시간대별 접속 수 히트맵",
    cell: (d: number, s: number, n: number) => `${DAYS[d]}요일 ${SLOTS[s]}부터 4시간: ${n}백 명`,
    few: "적음",
    more: (m: number) => `많음 (${m}백 명)`,
    sel: (d: number, s: number, n: number) => `${DAYS[d]}요일 ${SLOTS[s]}~: ${n}백 명`,
    on: "진할수록 많아요. 색 범례가 있어야 진하기를 값으로 읽어요.",
    off: "범례가 없으면 진하기가 얼마인지 알 수 없어요 — 히트맵에는 범례가 꼭 필요해요(DVC).",
  },
  en: {
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    slots: ["12AM", "4AM", "8AM", "12PM", "4PM", "8PM"],
    title: "Visits by day and time",
    sub: "Each cell = 4 hours · in hundreds of visitors",
    day: "Day",
    hint: "Tab to a cell, then use ←/→ for time and ↑/↓ for day.",
    legend: "Color legend",
    label: "Heatmap of visits by day and time",
    cell: (d: number, s: number, n: number) => `${["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][d]}, 4 hours from ${["12AM", "4AM", "8AM", "12PM", "4PM", "8PM"][s]}: ${n} hundred visitors`,
    few: "Fewer",
    more: (m: number) => `More (${m} hundred)`,
    sel: (d: number, s: number, n: number) => `${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][d]} ${["12AM", "4AM", "8AM", "12PM", "4PM", "8PM"][s]}+: ${n} hundred visitors`,
    on: "Darker means more. You need the color legend to read darkness as a value.",
    off: "Without a legend you can't tell what a shade means — a heatmap always needs one (DVC).",
  },
};

export function Heatmap({ locale = "ko" }: { locale?: Locale }) {
  const x = HEAT_TEXT[locale];
  const [legend, setLegend] = useState(true);
  const [sel, setSel] = useState({ d: 3, s: 3 });
  const max = Math.max(...HEAT.flat());
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    const k = e.key;
    const n = k === "ArrowRight" ? { ...sel, s: Math.min(5, sel.s + 1) } : k === "ArrowLeft" ? { ...sel, s: Math.max(0, sel.s - 1) } : k === "ArrowDown" ? { ...sel, d: Math.min(6, sel.d + 1) } : k === "ArrowUp" ? { ...sel, d: Math.max(0, sel.d - 1) } : null;
    if (!n) return;
    e.preventDefault();
    setSel(n);
    (e.currentTarget.querySelector(`[data-cell="${n.d}-${n.s}"]`) as SVGElement | null)?.focus();
  };
  const cw = 40;
  const ch = 22;
  const v = HEAT[sel.d][sel.s];
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={x.sub}
      table={{ head: [x.day, ...x.slots], rows: x.days.map((d, i) => [d, ...HEAT[i]]) }}
      hint={x.hint}
      controls={<Check label={x.legend} checked={legend} onChange={setLegend} />}
    >
      <ChartSvg viewBox={`0 0 ${40 + cw * 6} ${20 + ch * 7}`} className="w-full max-w-sm" role="group" aria-label={x.label} onKeyDown={onKey}>
        <g aria-hidden="true" fontSize={11} fill="var(--ink-muted)">
          {x.slots.map((s, i) => (
            <text key={s} x={40 + cw * i + cw / 2} y={12} textAnchor="middle">
              {s}
            </text>
          ))}
          {x.days.map((d, i) => (
            <text key={d} x={30} y={20 + ch * i + ch / 2 + 3} textAnchor="end">
              {d}
            </text>
          ))}
        </g>
        {HEAT.map((row, d) =>
          row.map((n, s) => {
            const on = sel.d === d && sel.s === s;
            return (
              <rect
                key={`${d}-${s}`}
                data-cell={`${d}-${s}`}
                x={40 + cw * s}
                y={20 + ch * d}
                width={cw - 2}
                height={ch - 2}
                rx={3}
                fill={`color-mix(in srgb, var(--c1) ${Math.round(12 + (n / max) * 88)}%, var(--surface))`}
                role="img"
                aria-label={x.cell(d, s, n)}
                tabIndex={on ? 0 : -1}
                onFocus={() => setSel({ d, s })}
                onClick={() => setSel({ d, s })}
                stroke={on ? "var(--ink)" : "none"}
                strokeWidth={2}
                className="cursor-pointer outline-none"
              />
            );
          }),
        )}
      </ChartSvg>
      {legend && (
        <div data-heat-legend aria-hidden="true" className="flex items-center gap-2 text-xs text-ink-muted">
          {x.few} <span className="h-3 w-32 rounded" style={{ background: "linear-gradient(to right, color-mix(in srgb, var(--c1) 12%, var(--surface)), var(--c1))" }} /> {x.more(max)}
        </div>
      )}
      <p aria-hidden="true" className="text-sm font-semibold">
        {x.sel(sel.d, sel.s, v)}
      </p>
      <Status>{legend ? x.on : x.off}</Status>
    </ChartFrame>
  );
}

/* ───────── 히스토그램 ───────── */

const LATENCY = [120, 135, 150, 160, 170, 180, 185, 190, 195, 200, 205, 210, 215, 220, 225, 230, 238, 245, 250, 255, 262, 270, 280, 290, 300, 315, 330, 345, 360, 380, 410, 450, 520, 610, 720];

const HIST_TEXT = {
  ko: {
    title: "응답 시간 분포",
    sub: (n: number, w: number) => `요청 ${n}건 · 구간 너비 ${w}ms`,
    head: ["구간(ms)", "건수"],
    hint: "막대에 Tab, ←/→로 구간을 옮겨요.",
    width: "구간(bin) 너비",
    label: (n: number) => `응답 시간 히스토그램, 구간 ${n}개`,
    bin: (a: number, b: number, c: number) => `${a}~${b}ms: ${c}건`,
    status: (n: number) => `구간 ${n}개 — 너비가 좁으면 들쭉날쭉, 넓으면 모양이 뭉개져요. 대부분 150~300ms에 몰리고 오른쪽으로 꼬리가 길어요.`,
  },
  en: {
    title: "Response time distribution",
    sub: (n: number, w: number) => `${n} requests · bin width ${w}ms`,
    head: ["Bin (ms)", "Count"],
    hint: "Tab to a bar, then use ←/→ to move between bins.",
    width: "Bin width",
    label: (n: number) => `Response time histogram, ${n} bins`,
    bin: (a: number, b: number, c: number) => `${a}–${b}ms: ${c} ${c === 1 ? "request" : "requests"}`,
    status: (n: number) => `${n} bins — narrow bins look jagged, wide ones blur the shape. Most requests cluster at 150–300ms, with a long tail to the right.`,
  },
};

export function Histogram({ locale = "ko" }: { locale?: Locale }) {
  const x = HIST_TEXT[locale];
  const [width, setWidth] = useState(50);
  const b = bins(LATENCY, width, 100);
  const r = useRoving(b.length);
  const max = Math.max(...b.map((x) => x.count));
  // 건수라 눈금은 정수 간격으로
  const step = Math.max(1, Math.ceil(max / 4));
  const ticks = Array.from({ length: Math.ceil(max / step) + 1 }, (_, i) => i * step);
  const top = ticks[ticks.length - 1];
  const bw = PW / b.length;
  const sel = b[Math.min(r.sel, b.length - 1)];
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={x.sub(LATENCY.length, width)}
      table={{ head: x.head, rows: b.map((k) => [locale === "en" ? `${k.from}–${k.to}` : `${k.from}~${k.to}`, k.count]) }}
      hint={x.hint}
      controls={<Select label={x.width} value={width} options={[25, 50, 100, 200].map((v) => ({ value: v, label: `${v}ms` }))} onChange={(v) => (setWidth(v), r.setSel(0))} />}
    >
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={x.label(b.length)} onKeyDown={r.onKeyDown}>
        <g aria-hidden="true" fontSize={10} fill="var(--ink-muted)">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + PW} y1={M.t + PH - (t / top) * PH} y2={M.t + PH - (t / top) * PH} stroke="var(--line)" />
              <text x={M.l - 6} y={M.t + PH - (t / top) * PH + 3} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          {b.map((k, i) =>
            i % Math.ceil(b.length / 6) === 0 ? (
              <text key={i} x={M.l + bw * i} y={M.t + PH + 14} textAnchor={i === 0 ? "start" : "middle"}>
                {k.from}
              </text>
            ) : null,
          )}
          <text x={M.l + PW} y={H - 2} textAnchor="end" fontWeight={700}>
            ms
          </text>
        </g>
        {b.map((k, i) => (
          // 구간이 이어진 값이라 막대 사이를 거의 붙인다(FT)
          <rect key={i} x={M.l + bw * i + 0.5} y={M.t + PH - (k.count / top) * PH} width={bw - 1} height={(k.count / top) * PH} fill="var(--c1)" opacity={r.sel === i ? 1 : 0.75} aria-label={x.bin(k.from, k.to, k.count)} {...r.item(i)} className={`cursor-pointer ${focusCls}`} />
        ))}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {x.bin(sel.from, sel.to, sel.count)}
      </p>
      <Status>{x.status(b.length)}</Status>
    </ChartFrame>
  );
}

/* ───────── 박스 플롯 ───────── */

const GROUPS = [
  { name: "웹", values: [180, 195, 200, 210, 220, 230, 240, 250, 260, 275, 300, 520] },
  { name: "앱", values: [140, 150, 160, 165, 170, 180, 185, 190, 200, 210, 220, 230] },
  { name: "매장", values: [220, 260, 280, 300, 320, 340, 360, 380, 410, 450, 470, 500] },
];

const BOX_TEXT = {
  ko: {
    names: GROUPS.map((g) => g.name),
    title: "채널별 결제 시간 분포",
    sub: "채널마다 12건 · 단위 초",
    head: ["채널", "최소", "1사분위", "중앙값", "3사분위", "최대"],
    hint: "상자에 Tab, ←/→로 채널을 옮겨요.",
    points: "점 모두 보기",
    label: "채널별 결제 시간 박스 플롯",
    box: (n: string, b: ReturnType<typeof boxStats>) => `${n}: 중앙값 ${fmt(b.median)}초, 가운데 절반 ${fmt(b.q1)}~${fmt(b.q3)}초, 수염 ${b.low}~${b.high}초${b.outliers.length ? `, 튀는 값 ${b.outliers.join("·")}초` : ""}`,
    sel: (n: string, b: ReturnType<typeof boxStats>) => `${n}: 중앙값 ${fmt(b.median)}초 · 가운데 절반 ${fmt(b.q1)}~${fmt(b.q3)}초`,
    on: "점을 겹쳐 보면 상자가 12건을 다섯 숫자로 줄여 보인 것임을 알 수 있어요.",
    off: "상자 = 가운데 절반(1~3사분위), 굵은 선 = 중앙값, 수염 = 퍼진 범위, 빈 점 = 튀는 값.",
  },
  en: {
    names: ["Web", "App", "Store"],
    title: "Checkout time by channel",
    sub: "12 checkouts per channel · in seconds",
    head: ["Channel", "Min", "Q1", "Median", "Q3", "Max"],
    hint: "Tab to a box, then use ←/→ to move between channels.",
    points: "Show all points",
    label: "Box plot of checkout time by channel",
    box: (n: string, b: ReturnType<typeof boxStats>) => `${n}: median ${fmt(b.median)}s, middle half ${fmt(b.q1)}–${fmt(b.q3)}s, whiskers ${b.low}–${b.high}s${b.outliers.length ? `, outliers ${b.outliers.join(", ")}s` : ""}`,
    sel: (n: string, b: ReturnType<typeof boxStats>) => `${n}: median ${fmt(b.median)}s · middle half ${fmt(b.q1)}–${fmt(b.q3)}s`,
    on: "Overlaying the points shows that the box boils 12 checkouts down to five numbers.",
    off: "Box = middle half (Q1–Q3), thick line = median, whiskers = spread, hollow dots = outliers.",
  },
};

export function BoxPlot({ locale = "ko" }: { locale?: Locale }) {
  const x = BOX_TEXT[locale];
  const [points, setPoints] = useState(false);
  const r = useRoving(GROUPS.length);
  const y = (v: number) => M.t + PH - (v / 600) * PH;
  const band = PW / GROUPS.length;
  const st = GROUPS.map((g) => boxStats(g.values));
  const s = st[r.sel];
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={x.sub}
      table={{ head: x.head, rows: GROUPS.map((g, i) => [x.names[i], Math.min(...g.values), st[i].q1, st[i].median, st[i].q3, Math.max(...g.values)]) }}
      hint={x.hint}
      controls={<Check label={x.points} checked={points} onChange={setPoints} />}
    >
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={x.label} onKeyDown={r.onKeyDown}>
        <g aria-hidden="true" fontSize={10} fill="var(--ink-muted)">
          {[0, 200, 400, 600].map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + PW} y1={y(t)} y2={y(t)} stroke="var(--line)" />
              <text x={M.l - 6} y={y(t) + 3} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          {GROUPS.map((g, i) => (
            <text key={g.name} x={M.l + band * (i + 0.5)} y={M.t + PH + 14} textAnchor="middle">
              {x.names[i]}
            </text>
          ))}
        </g>
        {GROUPS.map((g, i) => {
          const c = M.l + band * (i + 0.5);
          const b = st[i];
          return (
            <g key={g.name} aria-label={x.box(x.names[i], b)} {...r.item(i)} className={`cursor-pointer ${focusCls}`}>
              <line x1={c} x2={c} y1={y(b.low)} y2={y(b.high)} stroke="var(--ink-muted)" />
              <line x1={c - 10} x2={c + 10} y1={y(b.low)} y2={y(b.low)} stroke="var(--ink-muted)" />
              <line x1={c - 10} x2={c + 10} y1={y(b.high)} y2={y(b.high)} stroke="var(--ink-muted)" />
              <rect x={c - 22} y={y(b.q3)} width={44} height={y(b.q1) - y(b.q3)} fill={seriesColor(i)} fillOpacity={0.3} stroke={r.sel === i ? "var(--ink)" : seriesColor(i)} strokeWidth={r.sel === i ? 2 : 1.5} rx={3} />
              <line x1={c - 22} x2={c + 22} y1={y(b.median)} y2={y(b.median)} stroke={seriesColor(i)} strokeWidth={3} />
              {b.outliers.map((o) => (
                <circle key={o} cx={c} cy={y(o)} r={3.5} fill="none" stroke={seriesColor(i)} strokeWidth={1.5} />
              ))}
              {points && g.values.map((v, k) => <circle key={k} data-raw cx={c + ((k % 5) - 2) * 6} cy={y(v)} r={2.2} fill="var(--ink)" opacity={0.6} />)}
            </g>
          );
        })}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {x.sel(x.names[r.sel], s)}
      </p>
      <Status>{points ? x.on : x.off}</Status>
    </ChartFrame>
  );
}

/* ───────── 트리맵 ───────── */

const SPEND = [
  { name: "인건비", children: [{ name: "개발", value: 42 }, { name: "디자인", value: 14 }, { name: "운영", value: 10 }] },
  { name: "마케팅", children: [{ name: "검색 광고", value: 12 }, { name: "SNS", value: 8 }, { name: "행사", value: 4 }] },
  { name: "인프라", children: [{ name: "서버", value: 7 }, { name: "도구", value: 3 }] },
];
// 영어판: 같은 구조, 이름만 영어. 금액은 억 원 → 1/1000 달러(1억 원 → $0.1M)
const SPEND_EN = [
  { name: "Payroll", children: [{ name: "Engineering", value: 42 }, { name: "Design", value: 14 }, { name: "Ops", value: 10 }] },
  { name: "Marketing", children: [{ name: "Search ads", value: 12 }, { name: "Social", value: 8 }, { name: "Events", value: 4 }] },
  { name: "Infrastructure", children: [{ name: "Servers", value: 7 }, { name: "Tools", value: 3 }] },
];

const TREE_TEXT = {
  ko: {
    spend: SPEND,
    title: "올해 지출 구성",
    sub: (t: number) => `전체 ${t}억 원 · 넓이 = 금액`,
    head: ["분류", "항목", "금액(억 원)"],
    money: (v: number) => v,
    hint: "사각형에 Tab, ←/→로 옮겨요.",
    level: "단계",
    levels: ["큰 분류", "세부 항목"],
    label: (top: boolean) => `올해 지출 트리맵, ${top ? "큰 분류" : "세부 항목"}`,
    cell: (path: string, v: number, p: number) => `${path} ${v}억 원, 전체의 ${p}%`,
    tag: (n: string, v: number) => [`${n} ${v}`],
    sel: (n: string, v: number, p: number) => `${n} ${v}억 원 · ${p}%`,
    top: "큰 분류: 인건비가 넓이의 절반이 넘어요.",
    detail: "세부 항목: 같은 색 안에서 다시 나눠 계층을 보여요. 작은 칸은 이름이 안 들어가 읽기 어려워요.",
  },
  en: {
    spend: SPEND_EN,
    title: "This year's spending",
    sub: (t: number) => `$${fmt(t / 10)}M in total · area = amount`,
    head: ["Category", "Group", "Amount ($M)"],
    money: (v: number) => v / 10,
    hint: "Tab to a rectangle, then use ←/→ to move.",
    level: "Level",
    levels: ["Categories", "Line items"],
    label: (top: boolean) => `Treemap of this year's spending, ${top ? "categories" : "line items"}`,
    cell: (path: string, v: number, p: number) => `${path} $${fmt(v / 10)}M, ${p}% of total`,
    // 이름이 길어 한 줄에 금액까지 넣으면 칸 밖으로 잘린다 — 금액은 둘째 줄(칸이 낮으면 생략)
    tag: (n: string, v: number) => [n, `$${fmt(v / 10)}M`],
    sel: (n: string, v: number, p: number) => `${n} $${fmt(v / 10)}M · ${p}%`,
    top: "Categories: payroll takes up more than half the area.",
    detail: "Line items: each color is split again to show the hierarchy. Small cells can't fit a name, so they're hard to read.",
  },
};

export function Treemap({ locale = "ko" }: { locale?: Locale }) {
  const x = TREE_TEXT[locale];
  const spend = x.spend;
  const [level, setLevel] = useState<"top" | "detail">("top");
  const groups = sliceDice(spend.map((g, gi) => ({ name: g.name, group: gi, value: g.children.reduce((a, c) => a + c.value, 0) })), { x: 0, y: 0, w: 320, h: 200 });
  const rects =
    level === "top"
      ? groups
      : groups.flatMap((g) => sliceDice(spend[g.group].children.map((c) => ({ ...c, group: g.group })), { x: g.x, y: g.y, w: g.w, h: g.h }));
  const total = groups.reduce((a, b) => a + b.value, 0);
  const r = useRoving(rects.length);
  const sel = rects[Math.min(r.sel, rects.length - 1)];
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={x.sub(total)}
      table={{ head: x.head, rows: spend.flatMap((g) => g.children.map((c) => [`${g.name} · ${c.name}`, g.name, x.money(c.value)])) }}
      hint={x.hint}
      controls={<Seg legend={x.level} options={[["top", x.levels[0]], ["detail", x.levels[1]]]} value={level} onChange={(v) => (setLevel(v), r.setSel(0))} />}
    >
      <ChartSvg viewBox="0 0 320 200" className="mx-auto w-full max-w-md" role="group" aria-label={x.label(level === "top")} onKeyDown={r.onKeyDown}>
        {rects.map((c, i) => (
          <g key={`${c.group}-${c.name}`}>
            <rect x={c.x + 1} y={c.y + 1} width={Math.max(0, c.w - 2)} height={Math.max(0, c.h - 2)} rx={4} fill={seriesColor(c.group)} fillOpacity={level === "top" ? 0.9 : 0.55 + 0.4 * (c.value / 42)} stroke={r.sel === i ? "var(--ink)" : "none"} strokeWidth={2} aria-label={x.cell(`${level === "detail" ? `${spend[c.group].name} › ` : ""}${c.name}`, c.value, Math.round((c.value / total) * 100))} {...r.item(i)} className="cursor-pointer outline-none" />
            {c.w > 44 && c.h > 22 && (
              <text x={c.x + 6} y={c.y + 16} fontSize={11} fontWeight={700} fill="white" aria-hidden="true" pointerEvents="none">
                {x.tag(c.name, c.value).map((line, k) =>
                  k === 0 ? line : c.h > 40 && (
                    <tspan key={k} x={c.x + 6} dy="1.25em">
                      {line}
                    </tspan>
                  ),
                )}
              </text>
            )}
          </g>
        ))}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {x.sel(sel.name, sel.value, Math.round((sel.value / total) * 100))}
      </p>
      <Status>{level === "top" ? x.top : x.detail}</Status>
    </ChartFrame>
  );
}

/* ───────── 레이더 차트 ───────── */

const AXES = ["속도", "가격", "디자인", "지원", "기능"];
const PRODUCTS: Series[] = [
  { name: "우리 앱", values: [4, 3, 5, 2, 4] },
  { name: "경쟁 앱", values: [3, 5, 3, 4, 3] },
];

const RADAR_TEXT = {
  ko: {
    axes: AXES,
    products: PRODUCTS,
    title: "앱 평가 비교",
    sub: "5점 만점",
    item: "항목",
    hint: "꼭짓점에 Tab, ←/→로 항목을 옮겨요.",
    same: "같은 데이터를",
    views: ["레이더", "막대"],
    both: "경쟁 앱 겹쳐 보기",
    label: "앱 평가 레이더 차트",
    point: (a: string, parts: string[]) => `${a}: ${parts.join(", ")}`,
    score: (n: string, v: number | null) => `${n} ${v}점`,
    barLabel: "앱 평가 막대 차트",
    radar: "모양(면적)으로 강약을 한눈에 보지만, 항목 순서를 바꾸면 모양도 바뀌고 값끼리 길이를 견주기는 어려워요.",
    bar: "같은 값을 막대로: 항목마다 어느 앱이 높은지 길이로 바로 비교돼요.",
  },
  en: {
    axes: ["Speed", "Price", "Design", "Support", "Features"],
    products: PRODUCTS.map((p, i) => ({ ...p, name: ["Our app", "Rival app"][i] })),
    title: "App ratings compared",
    sub: "Out of 5",
    item: "Criterion",
    hint: "Tab to a point, then use ←/→ to move between criteria.",
    same: "Same data as",
    views: ["Radar", "Bar"],
    both: "Overlay the rival app",
    label: "Radar chart of app ratings",
    point: (a: string, parts: string[]) => `${a}: ${parts.join(", ")}`,
    score: (n: string, v: number | null) => `${n} ${v} out of 5`,
    barLabel: "Bar chart of app ratings",
    radar: "The shape (area) shows strengths and weaknesses at a glance, but reordering the criteria changes the shape, and lengths are hard to compare.",
    bar: "The same values as bars: for each criterion, you can see which app scores higher straight from the length.",
  },
};

export function RadarChart({ locale = "ko" }: { locale?: Locale }) {
  const x = RADAR_TEXT[locale];
  const axes = x.axes;
  const [view, setView] = useState<"radar" | "bar">("radar");
  const [both, setBoth] = useState(true);
  const shown = both ? x.products : x.products.slice(0, 1);
  const r = useRoving(axes.length);
  const pt = (i: number, v: number) => {
    const a = (i / axes.length) * Math.PI * 2;
    return [r2(110 + Math.sin(a) * v * 16), r2(100 - Math.cos(a) * v * 16)] as const;
  };
  return (
    <ChartFrame
      locale={locale}
      title={x.title}
      subtitle={x.sub}
      table={{ head: [x.item, ...shown.map((p) => p.name)], rows: axes.map((a, i) => [a, ...shown.map((p) => p.values[i] ?? 0)]) }}
      hint={x.hint}
      controls={
        <>
          <Seg legend={x.same} options={[["radar", x.views[0]], ["bar", x.views[1]]]} value={view} onChange={setView} />
          <Check label={x.both} checked={both} onChange={setBoth} />
        </>
      }
    >
      {view === "radar" ? (
        <ChartSvg viewBox="0 0 220 200" className="mx-auto w-full max-w-xs" role="group" aria-label={x.label} onKeyDown={r.onKeyDown}>
          <g aria-hidden="true">
            {[1, 2, 3, 4, 5].map((lv) => (
              <polygon key={lv} points={axes.map((_, i) => pt(i, lv).join(",")).join(" ")} fill="none" stroke="var(--line)" />
            ))}
            {axes.map((a, i) => {
              const [px, py] = pt(i, 5.9);
              return (
                <g key={a}>
                  <line x1={110} y1={100} x2={pt(i, 5)[0]} y2={pt(i, 5)[1]} stroke="var(--line)" />
                  <text x={px} y={py + 3} textAnchor="middle" fontSize={10} fill="var(--ink-muted)">
                    {a}
                  </text>
                </g>
              );
            })}
            {shown.map((p, si) => (
              <polygon key={p.name} points={p.values.map((v, i) => pt(i, v ?? 0).join(",")).join(" ")} fill={seriesColor(si)} fillOpacity={0.2} stroke={seriesColor(si)} strokeWidth={2} />
            ))}
          </g>
          {axes.map((a, i) => {
            const [px, py] = pt(i, PRODUCTS[0].values[i] ?? 0);
            return <circle key={a} cx={px} cy={py} r={r.sel === i ? 5 : 3.5} fill={seriesColor(0)} aria-label={x.point(a, shown.map((p) => x.score(p.name, p.values[i])))} {...r.item(i)} className={`cursor-pointer ${focusCls}`} />;
          })}
        </ChartSvg>
      ) : (
        <XY locale={locale} kind="bar" series={shown} labels={axes} yMax={5} grid={5} legend={false} label={x.barLabel} />
      )}
      <ul aria-hidden="true" className="flex gap-4 text-sm">
        {shown.map((p, si) => (
          <li key={p.name} className="flex items-center gap-1.5">
            <span className="inline-block size-3 rounded-sm" style={{ background: seriesColor(si) }} />
            {p.name}
          </li>
        ))}
      </ul>
      <Status>{view === "radar" ? x.radar : x.bar}</Status>
    </ChartFrame>
  );
}

/* ───────── 불릿 차트 ───────── */

const BULLET_TEXT = {
  ko: {
    title: "이번 분기 매출",
    sub: "목표 100억 원 · 단위 억 원",
    head: ["구분", "값(억 원)"],
    rows: (v: number): (string | number)[][] => [["실적", v], ["목표", 100], ["나쁨 구간", "0~60"], ["보통 구간", "60~90"], ["좋음 구간", "90~120"]],
    actual: (v: number) => `실적 ${v}억 원`,
    target: "목표선",
    ranges: "평가 구간",
    band: (v: number) => (v < 60 ? "나쁨" : v < 90 ? "보통" : "좋음"),
    label: (v: number, t: boolean, r: boolean, band: string) => `이번 분기 매출 불릿 차트: 실적 ${v}억 원${t ? `, 목표 100억 원의 ${Math.round(v)}%` : ""}${r ? `, ${band} 구간` : ""}`,
    tick: (t: number) => t,
    on: (v: number) => `목표 대비 ${Math.round(v)}% — ${v >= 100 ? "목표선을 넘었어요" : `목표까지 ${100 - v}억 원`}.`,
    off: "목표선을 끄면 막대만 남아 진행 막대와 같아져요. 불릿 차트는 목표선과 평가 구간이 더 있어요.",
  },
  // 영어판 금액: 억 원 → 1/1000 달러(100억 원 → $10M)
  en: {
    title: "Revenue this quarter",
    sub: "Target $10M · in $M",
    head: ["Measure", "Value ($M)"],
    rows: (v: number): (string | number)[][] => [["Actual", v / 10], ["Target", 10], ["Poor range", "0–6"], ["Fair range", "6–9"], ["Good range", "9–12"]],
    actual: (v: number) => `Actual $${fmt(v / 10)}M`,
    target: "Target line",
    ranges: "Qualitative ranges",
    band: (v: number) => (v < 60 ? "poor" : v < 90 ? "fair" : "good"),
    label: (v: number, t: boolean, r: boolean, band: string) => `Bullet chart of revenue this quarter: actual $${fmt(v / 10)}M${t ? `, ${Math.round(v)}% of the $10M target` : ""}${r ? `, ${band} range` : ""}`,
    tick: (t: number) => t / 10,
    on: (v: number) => `${Math.round(v)}% of target — ${v >= 100 ? "past the target line" : `$${fmt((100 - v) / 10)}M to go`}.`,
    off: "Turn off the target line and only the bar is left, just like a progress bar. A bullet chart adds the target line and qualitative ranges.",
  },
};

export function BulletChart({ locale = "ko" }: { locale?: Locale }) {
  const tx = BULLET_TEXT[locale];
  const [value, setValue] = useState(92);
  const [target, setTarget] = useState(true);
  const [ranges, setRanges] = useState(true);
  const max = 120;
  const x = (v: number) => 20 + (v / max) * 300;
  return (
    <ChartFrame locale={locale} title={tx.title} subtitle={tx.sub} table={{ head: tx.head, rows: tx.rows(value) }}>
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3">
        <label className="text-sm font-bold text-ink-muted">
          {tx.actual(value)}
          <input type="range" min={0} max={max} value={value} onChange={(e) => setValue(Number(e.target.value))} className="mt-1 block w-48 accent-accent" />
        </label>
        <Check label={tx.target} checked={target} onChange={setTarget} />
        <Check label={tx.ranges} checked={ranges} onChange={setRanges} />
      </div>
      <ChartSvg viewBox="0 0 340 70" className="mt-2 w-full" role="img" aria-label={tx.label(value, target, ranges, tx.band(value))}>
        {ranges && (
          <g data-ranges>
            <rect x={x(0)} y={10} width={x(60) - x(0)} height={34} fill="var(--ink-muted)" opacity={0.35} />
            <rect x={x(60)} y={10} width={x(90) - x(60)} height={34} fill="var(--ink-muted)" opacity={0.22} />
            <rect x={x(90)} y={10} width={x(120) - x(90)} height={34} fill="var(--ink-muted)" opacity={0.1} />
          </g>
        )}
        <rect x={x(0)} y={21} width={x(value) - x(0)} height={12} fill="var(--ink)" />
        {target && <line data-target x1={x(100)} x2={x(100)} y1={14} y2={40} stroke="var(--c2)" strokeWidth={3} />}
        <g fontSize={10} fill="var(--ink-muted)">
          {[0, 30, 60, 90, 120].map((t) => (
            <text key={t} x={x(t)} y={60} textAnchor="middle">
              {tx.tick(t)}
            </text>
          ))}
        </g>
      </ChartSvg>
      <Status>{target ? tx.on(value) : tx.off}</Status>
    </ChartFrame>
  );
}

/* ───────── 간트 차트 ───────── */

const TASKS = [
  { name: "기획", from: 0, to: 2, done: 100 },
  { name: "디자인", from: 1, to: 4, done: 100 },
  { name: "개발", from: 3, to: 8, done: 40 },
  { name: "시험", from: 7, to: 9, done: 0 },
  { name: "출시", from: 9, to: 10, done: 0 },
];
const TODAY = 5;

const GANTT_TEXT = {
  ko: {
    names: TASKS.map((k) => k.name),
    title: "앱 출시 일정",
    sub: "1~10주차",
    head: ["작업", "시작", "끝", "진행(%)"],
    wk: (n: number) => `${n}주차`,
    hint: "작업 막대에 Tab, ↑/↓로 다른 작업을 골라요.",
    today: "오늘 선",
    progress: "진행률 칠하기",
    label: "앱 출시 일정 간트 차트",
    bar: (n: string, a: number, b: number, d: number) => `${n}: ${a}주차~${b}주차, 진행 ${d}%`,
    todayTag: "오늘",
    sel: (n: string, a: number, b: number, d: number) => `${n}: ${a}~${b}주차 · 진행 ${d}%`,
    on: (w: number) => `오늘(${w}주차) 선으로 개발이 진행 중이고 시험은 아직인 게 보여요.`,
    off: "가로 막대 하나가 작업 하나 — 시작과 끝, 겹치는 기간을 봐요.",
  },
  en: {
    // 왼쪽 이름 칸이 좁아 짧은 낱말로
    names: ["Plan", "Design", "Build", "Test", "Launch"],
    title: "App launch schedule",
    sub: "Weeks 1–10",
    head: ["Task", "Start", "End", "Progress (%)"],
    wk: (n: number) => `Week ${n}`,
    hint: "Tab to a task bar, then use ↑/↓ to pick another task.",
    today: "Today line",
    progress: "Fill in progress",
    label: "Gantt chart of the app launch schedule",
    bar: (n: string, a: number, b: number, d: number) => `${n}: week ${a} to week ${b}, ${d}% done`,
    todayTag: "Today",
    sel: (n: string, a: number, b: number, d: number) => `${n}: weeks ${a}–${b} · ${d}% done`,
    on: (w: number) => `The today line (week ${w}) shows Build is under way and Test hasn't started yet.`,
    off: "One horizontal bar per task — see the start, the end and where tasks overlap.",
  },
};

export function GanttChart({ locale = "ko" }: { locale?: Locale }) {
  const tx = GANTT_TEXT[locale];
  const [today, setToday] = useState(true);
  const [progress, setProgress] = useState(true);
  const r = useRoving(TASKS.length);
  const x = (w: number) => 60 + w * 27;
  const t = TASKS[r.sel];
  return (
    <ChartFrame
      locale={locale}
      title={tx.title}
      subtitle={tx.sub}
      table={{ head: tx.head, rows: TASKS.map((k, i) => [tx.names[i], tx.wk(k.from + 1), tx.wk(k.to), k.done]) }}
      hint={tx.hint}
      controls={
        <>
          <Check label={tx.today} checked={today} onChange={setToday} />
          <Check label={tx.progress} checked={progress} onChange={setProgress} />
        </>
      }
    >
      <ChartSvg viewBox="0 0 340 180" className="w-full" role="group" aria-label={tx.label} onKeyDown={r.onKeyDown}>
        <g aria-hidden="true" fontSize={11} fill="var(--ink-muted)">
          {Array.from({ length: 11 }, (_, w) => (
            <g key={w}>
              <line x1={x(w)} x2={x(w)} y1={14} y2={170} stroke="var(--line)" />
              {w < 10 && (
                <text x={x(w) + 13} y={10} textAnchor="middle">
                  {w + 1}
                </text>
              )}
            </g>
          ))}
          {TASKS.map((k, i) => (
            <text key={k.name} x={52} y={35 + i * 30} textAnchor="end" fontSize={13}>
              {tx.names[i]}
            </text>
          ))}
        </g>
        {TASKS.map((k, i) => (
          <g key={k.name} aria-label={tx.bar(tx.names[i], k.from + 1, k.to, k.done)} {...r.item(i)} className="cursor-pointer outline-none">
            <rect x={x(k.from)} y={22 + i * 30} width={x(k.to) - x(k.from)} height={18} rx={4} fill="var(--c1)" fillOpacity={0.3} stroke={r.sel === i ? "var(--ink)" : "var(--c1)"} strokeWidth={r.sel === i ? 2 : 1} />
            {progress && k.done > 0 && <rect x={x(k.from)} y={22 + i * 30} width={((x(k.to) - x(k.from)) * k.done) / 100} height={18} rx={4} fill="var(--c1)" />}
          </g>
        ))}
        {today && (
          <g data-today aria-hidden="true">
            <line x1={x(TODAY)} x2={x(TODAY)} y1={14} y2={172} stroke="var(--c2)" strokeWidth={2} />
            <text x={x(TODAY) + 3} y={178} fontSize={9} fill="var(--c2)" fontWeight={700}>
              {tx.todayTag}
            </text>
          </g>
        )}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {tx.sel(tx.names[r.sel], t.from + 1, t.to, t.done)}
      </p>
      <Status>{today ? tx.on(TODAY + 1) : tx.off}</Status>
    </ChartFrame>
  );
}
