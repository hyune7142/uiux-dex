"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode, type SVGProps } from "react";
import type { Locale } from "@/lib/i18n";
import { fmt, niceTicks, stackValues } from "./chartMath";
import { panel } from "./ui";

// T-18 차트 체험의 공용 부품. 같은 작은 데이터 한 벌(월별 가입자)을 막대·선·영역으로 그리고,
// 표시(mark)마다 이름을 주어 키보드(←/→ 범주, ↑/↓ 계열)로 옮기며 차트 툴팁으로 값을 본다. 색은 CSS 변수(라이트·다크 두 벌).

export const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월"];
export type Series = { name: string; values: (number | null)[] };
export const SIGNUPS: Series[] = [
  { name: "웹", values: [120, 135, 150, 142, 168, 180] },
  { name: "앱", values: [80, 96, 110, 128, 140, 165] },
  { name: "매장", values: [60, 58, 64, 55, 62, 70] },
];
export const UNIT = "명";
// 영어판(T-20): 같은 데이터, 보이는 글자만 영어
export const MONTHS_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
export const SIGNUPS_EN: Series[] = SIGNUPS.map((s, i) => ({ ...s, name: ["Web", "App", "Store"][i] }));
const KIT_TEXT = {
  ko: { show: "데이터 표 보기", hide: "데이터 표 닫기", table: "데이터 표", month: "월", none: "없음", noValue: "값 없음", legend: "범례", pinned: "고정됨", signups: "가입자", num: (v: number) => `${fmt(v)}${UNIT}`, pct: (p: string) => ` (전체의 ${p}%)`, unitHead: (n: string) => `${n}(${UNIT})` },
  en: { show: "Show data table", hide: "Hide data table", table: "data table", month: "Month", none: "None", noValue: "no value", legend: "Legend", pinned: "pinned", signups: "Sign-ups", num: (v: number) => `${fmt(v)} sign-ups`, pct: (p: string) => ` (${p}% of total)`, unitHead: (n: string) => `${n} (sign-ups)` },
};

/** 범주형 3색 — 흰 바탕·어두운 바탕 모두 그림 대비 3:1 이상(이 사전의 값). */
export const paletteVars =
  "[--c1:#0066cc] [--c2:#c2410c] [--c3:#0f766e] dark:[--c1:#5aa2ff] dark:[--c2:#fb923c] dark:[--c3:#2dd4bf]";
export const seriesColor = (i: number) => `var(--c${(i % 3) + 1})`;

export const W = 340;
export const H = 210;
export const M = { l: 44, r: 14, t: 14, b: 30 };
export const PW = W - M.l - M.r;
export const PH = H - M.t - M.b;

/**
 * 차트 SVG. viewBox로 통째로 줄고 늘어나도 글자는 화면 기준 11px로 둔다 —
 * 실제 폭을 재어 --u(뷰박스 단위 / 화면 px)를 주고, 안의 글자 크기를 11px × --u로 덮어쓴다(글자마다 inline style이 있으면 그쪽이 이긴다).
 */
export function ChartSvg({ className = "", style, ...props }: SVGProps<SVGSVGElement>) {
  const ref = useRef<SVGSVGElement>(null);
  const vbW = Number(String(props.viewBox ?? "0 0 1 1").split(" ")[2]) || 1;
  const [u, setU] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setU(Math.round((vbW / Math.max(1, el.getBoundingClientRect().width)) * 1000) / 1000));
    ro.observe(el);
    return () => ro.disconnect();
  }, [vbW]);
  return <svg ref={ref} {...props} style={{ ...style, ["--u" as string]: u }} className={`${className} [&_text]:[font-size:calc(11px*var(--u))]`} />;
}

/** 글자 크기를 11px가 아닌 값으로(화면 기준 px) */
export const fs = (px: number) => ({ fontSize: `calc(${px}px * var(--u))` });

/** 제목·부제가 있는 차트 틀 + '데이터 표 보기'(차트 대체 설명). */
export function ChartFrame({
  title,
  subtitle,
  children,
  table,
  controls,
  hint,
  locale = "ko",
}: {
  locale?: Locale;
  title: string;
  subtitle?: string;
  children: ReactNode;
  table?: { head: string[]; rows: (string | number)[][] };
  controls?: ReactNode;
  hint?: string;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const tx = KIT_TEXT[locale];
  return (
    <div className={`${panel} ${paletteVars} mx-auto max-w-xl space-y-3`}>
      {controls && <div className="grid gap-3">{controls}</div>}
      <figure aria-labelledby={`${id}-t`} className="min-w-0">
        <figcaption>
          <p id={`${id}-t`} className="text-base font-bold">
            {title}
          </p>
          {subtitle && <p className="text-sm text-ink-muted">{subtitle}</p>}
        </figcaption>
        <div className="mt-2">{children}</div>
      </figure>
      {hint && <p className="text-xs text-ink-muted">{hint}</p>}
      {table && (
        <div>
          <button type="button" aria-expanded={open} aria-controls={`${id}-tbl`} onClick={() => setOpen(!open)} className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            {open ? tx.hide : tx.show}
          </button>
          {open && (
            <div id={`${id}-tbl`} className="mt-2 overflow-x-auto">
              <table className="w-full text-left text-sm tabular-nums">
                <caption className="sr-only">{title} — {tx.table}</caption>
                <thead>
                  <tr>
                    {table.head.map((h) => (
                      <th key={h} scope="col" className="border-b border-line px-2 py-1 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((r) => (
                    <tr key={String(r[0])}>
                      {r.map((c, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="border-b border-line px-2 py-1 font-semibold">
                            {c}
                          </th>
                        ) : (
                          <td key={i} className="border-b border-line px-2 py-1">
                            {typeof c === "number" ? fmt(c) : c}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export const seriesTable = (series: Series[], labels = MONTHS, locale: Locale = "ko") => ({
  head: [KIT_TEXT[locale].month, ...series.map((s) => KIT_TEXT[locale].unitHead(s.name))],
  rows: labels.map((m, ci) => [m, ...series.map((s) => s.values[ci] ?? KIT_TEXT[locale].none)]),
});

/** 범례: 누르면 계열 숨기기·보이기(aria-pressed), 올리거나 초점이면 나머지를 흐리게(카본 30%). */
export function Legend({
  series,
  hidden,
  onToggle,
  onFocusSeries,
  interactive = true,
  colors,
  locale = "ko",
}: {
  locale?: Locale;
  colors?: string[];
  series: Series[];
  hidden: Set<number>;
  onToggle?: (i: number) => void;
  onFocusSeries?: (i: number | null) => void;
  interactive?: boolean;
}) {
  return (
    <ul aria-label={KIT_TEXT[locale].legend} className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
      {series.map((s, i) => {
        const sw = <span aria-hidden="true" className="inline-block size-3 rounded-sm" style={{ background: colors?.[i] ?? seriesColor(i), opacity: hidden.has(i) ? 0.3 : 1 }} />;
        return (
          <li key={s.name}>
            {interactive ? (
              <button
                type="button"
                aria-pressed={!hidden.has(i)}
                onClick={() => onToggle?.(i)}
                onMouseEnter={() => onFocusSeries?.(i)}
                onMouseLeave={() => onFocusSeries?.(null)}
                onFocus={() => onFocusSeries?.(i)}
                onBlur={() => onFocusSeries?.(null)}
                className={`flex items-center gap-1.5 rounded-md px-1 ${hidden.has(i) ? "text-ink-muted line-through" : ""}`}
              >
                {sw}
                {s.name}
              </button>
            ) : (
              <span className="flex items-center gap-1.5">
                {sw}
                {s.name}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export type XYProps = {
  kind: "bar" | "line" | "area";
  series: Series[];
  labels?: string[];
  /** 막대·영역 쌓기: none 나란히(겹침) · stack 누적 · percent 100% 누적 */
  stack?: "none" | "stack" | "percent";
  horizontal?: boolean;
  grid?: number; // 가로 격자선 수(0이면 없음)
  vgrid?: boolean;
  axisTitles?: boolean;
  /** false면 세로축을 데이터 최솟값 근처에서 시작(0에서 시작하지 않음) */
  zero?: boolean;
  markers?: boolean;
  step?: boolean;
  dataLabels?: boolean;
  /** 선 끝에 계열 이름(직접 이름 붙이기) */
  endLabels?: boolean;
  hidden?: Set<number>;
  dim?: number | null;
  tooltip?: "item" | "axis" | "none";
  colors?: string[];
  yMax?: number;
  /** 축 범위 바깥 그리기(기준선·주석·오차 막대 등). 좌표 함수를 받는다. */
  overlay?: (s: { x: (ci: number) => number; y: (v: number) => number; bw: number }) => ReactNode;
  /** 계열이 둘 이상이면 차트 아래 범례(보기만). 범례 체험은 false로 끄고 직접 그린다. */
  legend?: boolean;
  label: string;
  locale?: Locale;
};

/** 막대·선·영역 차트. 표시마다 role=img + 이름, 묶음은 Tab 한 번(나머지는 tabIndex -1). */
export function XY({
  kind,
  series,
  locale = "ko",
  labels = locale === "en" ? MONTHS_EN : MONTHS,
  stack = "none",
  horizontal = false,
  grid = 4,
  vgrid = false,
  axisTitles = false,
  zero = true,
  markers = true,
  step = false,
  dataLabels = false,
  endLabels = false,
  hidden = new Set(),
  dim = null,
  tooltip = "item",
  colors,
  yMax,
  overlay,
  legend = true,
  label,
}: XYProps) {
  const [act, setAct] = useState<{ si: number; ci: number } | null>(null);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const vis = series.map((_, i) => i).filter((i) => !hidden.has(i));
  const color = (i: number) => colors?.[i] ?? seriesColor(i);
  const stacked = stack !== "none" && kind !== "line";
  const segs = stackValues(series.map((s, i) => (hidden.has(i) ? s.values.map(() => 0) : s.values)), stack === "percent");
  const all = vis.flatMap((i) => series[i].values.filter((v): v is number => v != null));
  const top = yMax ?? (stacked ? Math.max(...segs.flatMap((r) => r.map((s) => s[1])), 1) : Math.max(...all, 1));
  const bottom = zero || stacked ? 0 : Math.min(...all) * 0.9;
  const ticks = stack === "percent" ? [0, 25, 50, 75, 100] : niceTicks(top, Math.max(grid, 2), bottom);
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const n = labels.length;
  const len = horizontal ? PH : PW;
  const band = len / n;
  const val = (v: number) => ((Math.max(lo, v) - lo) / (hi - lo)) * (horizontal ? PW : PH);
  // 범주 위치(가운데)와 값 위치
  const cx = (ci: number) => (horizontal ? M.t + band * (ci + 0.5) : M.l + band * (ci + 0.5));
  const vy = (v: number) => (horizontal ? M.l + val(v) : M.t + PH - val(v));
  const tx = KIT_TEXT[locale];
  const unit = stack === "percent" ? "%" : locale === "en" ? "count" : UNIT;
  const nameOf = (si: number, ci: number) => {
    const v = series[si].values[ci];
    const pct = stack === "percent" ? tx.pct(fmt(segs[si][ci][1] - segs[si][ci][0])) : "";
    return `${labels[ci]} ${series[si].name} ${v == null ? tx.noValue : tx.num(v)}${pct}`;
  };

  const move = (e: KeyboardEvent) => {
    if (!act) return;
    if (e.key === "Escape") {
      setPinned(false);
      setAct(null);
      return;
    }
    const k = e.key;
    const vi = vis.indexOf(act.si);
    const next =
      k === "ArrowRight" ? { ...act, ci: Math.min(n - 1, act.ci + 1) }
      : k === "ArrowLeft" ? { ...act, ci: Math.max(0, act.ci - 1) }
      : k === "ArrowDown" ? { ...act, si: vis[Math.min(vis.length - 1, vi + 1)] }
      : k === "ArrowUp" ? { ...act, si: vis[Math.max(0, vi - 1)] }
      : k === "Home" ? { ...act, ci: 0 }
      : k === "End" ? { ...act, ci: n - 1 }
      : null;
    if (!next) return;
    e.preventDefault();
    setAct(next);
    (e.currentTarget.querySelector(`[data-mark="${next.si}-${next.ci}"]`) as SVGElement | null)?.focus();
  };
  const cur = act && vis.includes(act.si) ? act : null;
  const tabTarget = cur ?? { si: vis[0] ?? 0, ci: 0 };
  const markProps = (si: number, ci: number) => ({
    "data-mark": `${si}-${ci}`,
    role: "img",
    "aria-label": nameOf(si, ci),
    tabIndex: tabTarget.si === si && tabTarget.ci === ci ? 0 : -1,
    onFocus: () => setAct({ si, ci }),
    onMouseEnter: () => !pinned && setAct({ si, ci }),
    onClick: () => {
      setAct({ si, ci });
      setPinned((p) => !(p && cur?.si === si && cur?.ci === ci));
    },
    className: "cursor-pointer outline-none",
    opacity: dim != null && dim !== si ? 0.3 : 1,
  });

  // 표시 그리기
  const marks: ReactNode[] = [];
  const rings: ReactNode[] = [];
  if (kind === "bar") {
    // 나란히 놓인 막대가 셋 이상이면 좁아서 값 글을 세워 쓴다(글자는 화면 기준 11px라 겹치지 않게)
    const upright = !stacked && !horizontal && vis.length >= 3;
    const inner = stacked ? band * 0.55 : (band * 0.75) / Math.max(vis.length, 1);
    vis.forEach((si, k) => {
      series[si].values.forEach((v, ci) => {
        if (v == null) return;
        const [a, b] = stacked ? segs[si][ci] : [0, v];
        const off = stacked ? -inner / 2 : -band * 0.375 + k * inner;
        const p0 = vy(Math.max(a, lo));
        const p1 = vy(b);
        const r = horizontal
          ? { x: p0, y: cx(ci) + off, width: Math.max(0, p1 - p0), height: inner - 1 }
          : { x: cx(ci) + off, y: p1, width: inner - 1, height: Math.max(0, p0 - p1) };
        marks.push(<rect key={`${si}-${ci}`} {...r} rx={2} fill={color(si)} {...markProps(si, ci)} />);
        if (cur?.si === si && cur.ci === ci && focused) rings.push(<rect key="ring" x={r.x - 2} y={r.y - 2} width={r.width + 4} height={r.height + 4} rx={3} fill="none" stroke="var(--ink)" strokeWidth={2} />);
        if (dataLabels) {
          const t = stack === "percent" ? `${Math.round(b - a)}%` : fmt(v);
          marks.push(
            horizontal ? (
              <text key={`l${si}-${ci}`} x={stacked ? (p0 + p1) / 2 : p1 + 3} y={cx(ci) + off + inner / 2} dominantBaseline="middle" textAnchor={stacked ? "middle" : "start"} fontSize={9} fill={stacked ? "white" : "var(--ink)"} aria-hidden="true">
                {t}
              </text>
            ) : (
              <text key={`l${si}-${ci}`} x={cx(ci) + off + inner / 2} y={stacked ? (p0 + p1) / 2 + 3 : p1 - 3} textAnchor={upright ? "start" : "middle"} transform={upright ? `rotate(-90 ${cx(ci) + off + inner / 2} ${p1 - 3})` : undefined} dominantBaseline={upright ? "middle" : undefined} fontSize={9} fill={stacked ? "white" : "var(--ink)"} aria-hidden="true">
                {t}
              </text>
            ),
          );
        }
      });
    });
  } else {
    vis.forEach((si) => {
      const pts = series[si].values.map((v, ci) => (v == null ? null : ([cx(ci), vy(stacked ? segs[si][ci][1] : v)] as const)));
      // 빈 값이면 선을 끊는다(보간하지 않음)
      let d = "";
      let prev: readonly [number, number] | null = null;
      for (const p of pts) {
        if (!p) {
          prev = null;
          continue;
        }
        d += prev ? (step ? ` H${(prev[0] + p[0]) / 2} V${p[1]} H${p[0]}` : ` L${p[0]} ${p[1]}`) : ` M${p[0]} ${p[1]}`;
        prev = p;
      }
      if (kind === "area") {
        const baseOf = (ci: number) => vy(stacked ? segs[si][ci][0] : lo);
        const valid = pts.map((p, ci) => [p, ci] as const).filter(([p]) => p);
        const area = valid.map(([p]) => `${p![0]} ${p![1]}`).join(" L") + " L" + [...valid].reverse().map(([p, ci]) => `${p![0]} ${baseOf(ci)}`).join(" L");
        marks.push(<path key={`a${si}`} d={`M${area} Z`} fill={color(si)} opacity={(dim != null && dim !== si ? 0.1 : stacked ? 0.85 : 0.25)} aria-hidden="true" />);
      }
      marks.push(<path key={`p${si}`} d={d.trim()} fill="none" stroke={color(si)} strokeWidth={2.5} opacity={dim != null && dim !== si ? 0.3 : 1} aria-hidden="true" />);
      pts.forEach((p, ci) => {
        if (!p) return;
        const on = cur?.si === si && cur.ci === ci;
        marks.push(<circle key={`${si}-${ci}`} cx={p[0]} cy={p[1]} r={markers || on ? 4 : 6} fill={markers || on ? color(si) : "transparent"} stroke={markers ? "var(--surface)" : "none"} strokeWidth={1.5} {...markProps(si, ci)} />);
        if (on && focused) rings.push(<circle key="ring" cx={p[0]} cy={p[1]} r={7} fill="none" stroke="var(--ink)" strokeWidth={2} />);
        if (dataLabels)
          marks.push(
            <text key={`l${si}-${ci}`} x={p[0]} y={p[1] - 8} textAnchor="middle" fontSize={9} fill="var(--ink)" aria-hidden="true">
              {fmt(series[si].values[ci]!)}
            </text>,
          );
      });
      if (endLabels) {
        const last = [...pts].reverse().find(Boolean);
        if (last)
          marks.push(
            <text key={`e${si}`} x={last[0] + 6} y={last[1] + 3} fontSize={10} fontWeight={700} fill={color(si)} aria-hidden="true">
              {series[si].name}
            </text>,
          );
      }
    });
  }

  const tip =
    cur && tooltip !== "none" ? (
      <div
        data-tooltip
        aria-hidden="true"
        className="pointer-events-none absolute z-10 min-w-28 -translate-x-1/2 -translate-y-full rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs shadow-md"
        style={{
          left: `${((horizontal ? vy(series[cur.si].values[cur.ci] ?? lo) : cx(cur.ci)) / W) * 100}%`,
          top: `${((horizontal ? cx(cur.ci) - 10 : M.t + 4) / H) * 100}%`,
        }}
      >
        <p className="font-bold">
          {labels[cur.ci]}
          {pinned && <span className="ml-1 font-normal text-ink-muted">({tx.pinned})</span>}
        </p>
        {(tooltip === "axis" ? vis : [cur.si]).map((si) => (
          <p key={si} className="flex items-center gap-1.5">
            <span className="inline-block size-2 rounded-full" style={{ background: color(si) }} />
            {series[si].name} <span className="ml-auto pl-2 font-semibold tabular-nums">{series[si].values[cur.ci] == null ? tx.none : tx.num(series[si].values[cur.ci]!)}</span>
          </p>
        ))}
      </div>
    ) : null;

  return (
    <div className="relative" onMouseLeave={() => !pinned && !focused && setAct(null)}>
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={label} onKeyDown={move} onFocus={() => setFocused(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && (setFocused(false), !pinned && setAct(null))}>
        <g aria-hidden="true" fontSize={11} fill="var(--ink-muted)">
          {ticks.map((t) => {
            const p = vy(t);
            return (
              <g key={t}>
                {grid > 0 && (horizontal ? <line x1={p} x2={p} y1={M.t} y2={M.t + PH} stroke="var(--line)" /> : <line x1={M.l} x2={M.l + PW} y1={p} y2={p} stroke="var(--line)" />)}
                {horizontal ? (
                  <text x={p} y={M.t + PH + 14} textAnchor="middle">
                    {fmt(t)}
                  </text>
                ) : (
                  <text x={M.l - 6} y={p + 3} textAnchor="end">
                    {fmt(t)}
                  </text>
                )}
              </g>
            );
          })}
          {vgrid && labels.map((_, ci) => (horizontal ? <line key={ci} x1={M.l} x2={M.l + PW} y1={cx(ci)} y2={cx(ci)} stroke="var(--line)" /> : <line key={ci} x1={cx(ci)} x2={cx(ci)} y1={M.t} y2={M.t + PH} stroke="var(--line)" />))}
          {labels.map((m, ci) =>
            horizontal ? (
              <text key={m} x={M.l - 6} y={cx(ci) + 3} textAnchor="end">
                {m}
              </text>
            ) : locale === "en" && n > 8 && ci % 2 ? null : (
              // 영어 달 이름(Jan…)은 9칸부터 서로 붙어서 한 칸 건너 적는다
              <text key={m} x={cx(ci)} y={M.t + PH + 14} textAnchor="middle">
                {m}
              </text>
            ),
          )}
          {/* 0 기준선은 격자선보다 진하게 */}
          {horizontal ? <line x1={vy(lo)} x2={vy(lo)} y1={M.t} y2={M.t + PH} stroke="var(--ink-muted)" /> : <line x1={M.l} x2={M.l + PW} y1={vy(lo)} y2={vy(lo)} stroke="var(--ink-muted)" />}
          {axisTitles && (
            <>
              <text x={M.l} y={8} fontWeight={700}>
                {horizontal ? tx.month : `${tx.signups}${locale === "en" ? " " : ""}(${unit})`}
              </text>
              <text x={M.l + PW} y={H - 2} textAnchor="end" fontWeight={700}>
                {horizontal ? `${tx.signups}${locale === "en" ? " " : ""}(${unit})` : tx.month}
              </text>
            </>
          )}
        </g>
        {cur && tooltip === "axis" && !horizontal && <line x1={cx(cur.ci)} x2={cx(cur.ci)} y1={M.t} y2={M.t + PH} stroke="var(--ink-muted)" strokeDasharray="3 3" aria-hidden="true" data-crosshair />}
        {marks}
        {overlay?.({ x: cx, y: vy, bw: band })}
        <g aria-hidden="true">{rings}</g>
      </ChartSvg>
      {tip}
      {legend && series.length > 1 && (
        <div className="mt-1">
          <Legend series={series} hidden={hidden} interactive={false} colors={colors} locale={locale} />
        </div>
      )}
    </div>
  );
}

export const keyHint = "차트에 Tab으로 들어가 ←/→로 달, ↑/↓로 계열을 옮겨요. 누르면 툴팁이 고정되고 Esc로 닫혀요.";
export const keyHintEn = "Tab into the chart, then use ←/→ to move between months and ↑/↓ between series. Click to pin the tooltip; Esc closes it.";
