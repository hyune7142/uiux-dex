"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { ChartFrame, ChartSvg, keyHint, keyHintEn, Legend, M, MONTHS, MONTHS_EN, PH, PW, SIGNUPS, SIGNUPS_EN, seriesColor, seriesTable, W, H, XY, type Series } from "./chartKit";
import { fmt, waterfall } from "./chartMath";
import { Check, Status, useRoving } from "./DataViz";
import { Seg } from "./Layouts";
import { Select } from "./MotionMore";

// T-18 묶음 2: 차트 구성(축·격자선·범례·레이블·툴팁·주석·기준선·색·대체 설명·확대·오차 막대·작은 배수·드릴다운)과
// 차트 종류 셋(스파크라인·워터폴·생키). 데이터는 모두 지어낸 예시이고, 차트는 SVG로 직접 그린다.

/** 언어별 공용 데이터(값은 같고 이름만 다르다). */
const DATA = {
  ko: { months: MONTHS, signups: SIGNUPS, hint: keyHint, sub: "2026년 1~6월 · 단위 명" },
  en: { months: MONTHS_EN, signups: SIGNUPS_EN, hint: keyHintEn, sub: "Jan–Jun 2026 · Unit: sign-ups" },
};

/* ───────── 축 ───────── */

const AXIS_TEXT = {
  ko: {
    title: "매장 월 가입자",
    start: "세로축 시작",
    zero: "0부터",
    cut: "잘라서",
    ticks: "눈금 수(대략)",
    tickLabel: (n: number) => `${n}칸`,
    titles: "축 제목",
    label: (zero: boolean) => `매장 월 가입자 막대 차트, 세로축 ${zero ? "0부터" : "잘라서 시작"}`,
    zeroNote: "0부터: 4월 55명과 6월 70명의 막대 길이 차이가 실제 차이(약 1.3배)와 맞아요.",
    cutNote: "잘라서 시작: 같은 값인데 6월 막대가 4월보다 몇 배나 길어 보여요 — 막대는 0에서 시작해요.",
  },
  en: {
    title: "Monthly store sign-ups",
    start: "Y-axis start",
    zero: "From 0",
    cut: "Cut",
    ticks: "Ticks (approx.)",
    tickLabel: (n: number) => `${n} steps`,
    titles: "Axis titles",
    label: (zero: boolean) => `Monthly store sign-ups bar chart, y-axis ${zero ? "from 0" : "cut (not from 0)"}`,
    zeroNote: "From 0: the bar lengths for April (55) and June (70) match the real difference (about 1.3×).",
    cutNote: "Cut: same values, yet June's bar looks several times longer than April's — bars start at 0.",
  },
};

export function ChartAxis({ locale = "ko" }: { locale?: Locale }) {
  const x = AXIS_TEXT[locale];
  const d = DATA[locale];
  const store: Series[] = [d.signups[2]];
  const [zero, setZero] = useState(true);
  const [titles, setTitles] = useState(false);
  const [ticks, setTicks] = useState(4);
  return (
    <ChartFrame
      title={x.title}
      subtitle={d.sub}
      table={seriesTable(store, d.months, locale)}
      hint={d.hint}
      locale={locale}
      controls={
        <>
          <Seg legend={x.start} options={[["zero", x.zero], ["cut", x.cut]]} value={zero ? "zero" : "cut"} onChange={(v) => setZero(v === "zero")} />
          <Select label={x.ticks} value={ticks} options={[2, 4, 6].map((n) => ({ value: n, label: x.tickLabel(n) }))} onChange={setTicks} />
          <Check label={x.titles} checked={titles} onChange={setTitles} />
        </>
      }
    >
      <XY kind="bar" series={store} zero={zero} grid={ticks} axisTitles={titles} label={x.label(zero)} locale={locale} />
      <Status>{zero ? x.zeroNote : x.cutNote}</Status>
    </ChartFrame>
  );
}

/* ───────── 격자선 ───────── */

const GRID_TEXT = {
  ko: {
    title: "채널별 월 가입자 추이",
    h: "가로 격자선",
    hLabel: (n: number) => (n ? `약 ${n}줄` : "없음"),
    v: "세로 격자선",
    label: "채널별 월 가입자 선 차트",
    notes: {
      0: "격자선이 없으면 축에서 먼 점의 값을 어림하기 어려워요.",
      2: "격자선이 적으면 값 어림이 거칠어요.",
      4: "격자선 몇 줄이면 값을 어림하면서도 데이터가 앞에 보여요.",
      10: "격자선이 너무 많으면 선보다 격자가 눈에 띄어요 — GSS는 최대 10줄.",
    } as Record<number, string>,
  },
  en: {
    title: "Monthly sign-ups by channel",
    h: "Horizontal gridlines",
    hLabel: (n: number) => (n ? `About ${n}` : "None"),
    v: "Vertical gridlines",
    label: "Monthly sign-ups by channel line chart",
    notes: {
      0: "Without gridlines, it's hard to estimate points far from the axis.",
      2: "With few gridlines, estimates are rough.",
      4: "A few gridlines let you estimate values while the data stays in front.",
      10: "Too many gridlines and the grid stands out more than the lines — GSS caps it at 10.",
    } as Record<number, string>,
  },
};

export function Gridlines({ locale = "ko" }: { locale?: Locale }) {
  const x = GRID_TEXT[locale];
  const d = DATA[locale];
  const [n, setN] = useState(4);
  const [v, setV] = useState(false);
  return (
    <ChartFrame
      title={x.title}
      subtitle={d.sub}
      table={seriesTable(d.signups, d.months, locale)}
      hint={d.hint}
      locale={locale}
      controls={
        <>
          <Select label={x.h} value={n} options={[0, 2, 4, 10].map((k) => ({ value: k, label: x.hLabel(k) }))} onChange={setN} />
          <Check label={x.v} checked={v} onChange={setV} />
        </>
      }
    >
      <XY kind="line" series={d.signups} grid={n} vgrid={v} label={x.label} locale={locale} />
      <Status>
        {n === 0 && x.notes[0]}
        {n === 2 && x.notes[2]}
        {n === 4 && x.notes[4]}
        {n === 10 && x.notes[10]}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 범례 ───────── */

const LEGEND_TEXT = {
  ko: {
    title: "채널별 월 가입자 추이",
    hint: "범례 항목을 누르면 그 계열을 숨기거나 보여요. 올리거나 초점을 두면 나머지가 흐려져요.",
    seg: "이름 붙이기",
    bottom: "범례 아래",
    top: "범례 위",
    direct: "선 끝에 직접",
    label: "채널별 월 가입자 선 차트",
    directNote: "선 끝에 이름을 바로 붙이면 범례와 선을 오가며 색을 맞출 필요가 없어요(카본: 되도록 범례 대신 직접).",
    hiddenNote: (names: string) => `${names} 숨김 — 범례로 계열을 골라 볼 수 있어요.`,
    sep: "·",
    note: "범례는 색이 무엇을 뜻하는지 알려요. 넓은 화면은 아래, 휴대폰은 위에 두라는 지침도 있어요(머티리얼).",
  },
  en: {
    title: "Monthly sign-ups by channel",
    hint: "Press a legend item to hide or show that series. Hover or focus it to dim the rest.",
    seg: "Labeling",
    bottom: "Legend below",
    top: "Legend above",
    direct: "Direct at line ends",
    label: "Monthly sign-ups by channel line chart",
    directNote: "Naming each line at its end means no matching colors back and forth with a legend (Carbon: prefer direct labels where possible).",
    hiddenNote: (names: string) => `${names} hidden — use the legend to pick which series to see.`,
    sep: ", ",
    note: "A legend tells you what each color means. Some guidance puts it below on wide screens and above on phones (Material).",
  },
};

export function ChartLegend({ locale = "ko" }: { locale?: Locale }) {
  const x = LEGEND_TEXT[locale];
  const d = DATA[locale];
  const signups = d.signups;
  const [hidden, setHidden] = useState<Set<number>>(new Set());
  const [dim, setDim] = useState<number | null>(null);
  const [pos, setPos] = useState<"bottom" | "top" | "direct">("bottom");
  const toggle = (i: number) => {
    const next = new Set(hidden);
    if (next.has(i)) next.delete(i);
    else if (next.size < signups.length - 1) next.add(i); // 하나는 남긴다
    setHidden(next);
  };
  const legend = <Legend series={signups} hidden={hidden} onToggle={toggle} onFocusSeries={setDim} locale={locale} />;
  return (
    <ChartFrame
      title={x.title}
      subtitle={d.sub}
      table={seriesTable(signups, d.months, locale)}
      hint={x.hint}
      locale={locale}
      controls={<Seg legend={x.seg} options={[["bottom", x.bottom], ["top", x.top], ["direct", x.direct]]} value={pos} onChange={setPos} />}
    >
      {pos === "top" && <div className="mb-2">{legend}</div>}
      <XY kind="line" series={signups} hidden={hidden} dim={dim} endLabels={pos === "direct"} legend={false} label={x.label} locale={locale} />
      {pos === "bottom" && <div className="mt-2">{legend}</div>}
      <Status>
        {pos === "direct" ? x.directNote : hidden.size ? x.hiddenNote([...hidden].map((i) => signups[i].name).join(x.sep)) : x.note}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 데이터 레이블 ───────── */

const LABEL_TEXT = {
  ko: {
    title: "채널별 월 가입자",
    seg: "차트",
    bar: "막대",
    line: "선",
    check: (bar: boolean) => (bar ? "막대 위에 값" : "점 위 값 + 선 끝 이름"),
    label: (bar: boolean) => `채널별 월 가입자 ${bar ? "막대" : "선"} 차트`,
    lineNote: "선 끝 이름이 범례를 대신하고, 값이 점 위에 바로 있어요. 점이 많으면 글이 겹쳐요 — 그때는 고른 점만.",
    barNote: "값을 막대 위에 적으면 눈금을 따라가지 않아도 정확한 수를 읽어요.",
    offNote: "레이블이 없으면 값은 눈금과 툴팁으로 어림해요.",
  },
  en: {
    title: "Monthly sign-ups by channel",
    seg: "Chart",
    bar: "Bar",
    line: "Line",
    check: (bar: boolean) => (bar ? "Values above bars" : "Values above points + names at line ends"),
    label: (bar: boolean) => `Monthly sign-ups by channel ${bar ? "bar" : "line"} chart`,
    lineNote: "Names at line ends replace the legend, and values sit right above the points. With many points the text overlaps — then label only selected points.",
    barNote: "Writing the value above each bar lets you read the exact number without following the ticks.",
    offNote: "Without labels, values are estimated from ticks and tooltips.",
  },
};

export function DataLabel({ locale = "ko" }: { locale?: Locale }) {
  const x = LABEL_TEXT[locale];
  const d = DATA[locale];
  const [kind, setKind] = useState<"bar" | "line">("bar");
  const [labels, setLabels] = useState(true);
  const series = kind === "bar" ? d.signups.slice(0, 1) : d.signups;
  return (
    <ChartFrame
      title={x.title}
      subtitle={d.sub}
      table={seriesTable(series, d.months, locale)}
      hint={d.hint}
      locale={locale}
      controls={
        <>
          <Seg legend={x.seg} options={[["bar", x.bar], ["line", x.line]]} value={kind} onChange={setKind} />
          <Check label={x.check(kind === "bar")} checked={labels} onChange={setLabels} />
        </>
      }
    >
      <XY kind={kind} series={series} dataLabels={labels} endLabels={labels && kind === "line"} legend={!(labels && kind === "line")} label={x.label(kind === "bar")} locale={locale} />
      <Status>{labels ? (kind === "line" ? x.lineNote : x.barNote) : x.offNote}</Status>
    </ChartFrame>
  );
}

/* ───────── 차트 툴팁 ───────── */

const TOOLTIP_TEXT = {
  ko: {
    title: "채널별 월 가입자 추이",
    seg: "툴팁",
    item: "항목 하나",
    axis: "축(같은 달 모두)",
    label: "채널별 월 가입자 선 차트",
    axisNote: "축 툴팁: 세로 점선(십자선)이 달을 따라가고 그 달의 세 계열 값을 한 번에 보여요.",
    itemNote: "항목 툴팁: 고른 점 하나의 값만 보여요.",
    pin: " 점을 누르면 툴팁이 고정되고(마우스 없이도 읽게), Esc로 닫혀요.",
  },
  en: {
    title: "Monthly sign-ups by channel",
    seg: "Tooltip",
    item: "Single item",
    axis: "Axis (whole month)",
    label: "Monthly sign-ups by channel line chart",
    axisNote: "Axis tooltip: a dashed vertical crosshair follows the month and shows all three series for that month at once.",
    itemNote: "Item tooltip: shows only the value of the selected point.",
    pin: " Clicking a point pins the tooltip (so it can be read without a mouse), and Esc closes it.",
  },
};

export function ChartTooltip({ locale = "ko" }: { locale?: Locale }) {
  const x = TOOLTIP_TEXT[locale];
  const d = DATA[locale];
  const [mode, setMode] = useState<"item" | "axis">("axis");
  return (
    <ChartFrame
      title={x.title}
      subtitle={d.sub}
      table={seriesTable(d.signups, d.months, locale)}
      hint={d.hint}
      locale={locale}
      controls={<Seg legend={x.seg} options={[["item", x.item], ["axis", x.axis]]} value={mode} onChange={setMode} />}
    >
      <XY kind="line" series={d.signups} tooltip={mode} label={x.label} locale={locale} />
      <Status>
        {mode === "axis" ? x.axisNote : x.itemNote}
        {x.pin}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 주석 ───────── */

const ANNOT_TEXT = {
  ko: {
    title: "웹 월 가입자",
    point: "점 주석 (5월)",
    line: "선 주석 (3월 개편)",
    band: "범위 주석 (4~5월)",
    label: "웹 월 가입자 선 차트",
    bandText: "봄 행사 기간",
    lineText: "앱 개편",
    pointText: "할인 메일 발송",
    srPoint: "주석: 5월 할인 메일 발송",
    srLine: "주석: 3월 앱 개편",
    srBand: "주석: 4~5월 봄 행사 기간",
    onNote: "주석은 '왜 이렇게 됐는지'를 차트 위에 짧게 적어요 — ONS는 50자 안팎(10~12낱말)을 권해요.",
    offNote: "주석이 없으면 5월에 왜 뛰었는지 알 수 없어요.",
  },
  en: {
    title: "Monthly web sign-ups",
    point: "Point annotation (May)",
    line: "Line annotation (March redesign)",
    band: "Range annotation (Apr–May)",
    label: "Monthly web sign-ups line chart",
    bandText: "Spring promo",
    lineText: "App redesign",
    pointText: "Discount email sent",
    srPoint: "Annotation: May, discount email sent",
    srLine: "Annotation: March, app redesign",
    srBand: "Annotation: April–May, spring promo",
    onNote: "Annotations note 'why this happened' briefly on the chart — ONS suggests around 50 characters (10–12 words).",
    offNote: "Without annotations, you can't tell why May jumped.",
  },
};

export function ChartAnnotation({ locale = "ko" }: { locale?: Locale }) {
  const tx = ANNOT_TEXT[locale];
  const d = DATA[locale];
  const [point, setPoint] = useState(true);
  const [line, setLine] = useState(false);
  const [band, setBand] = useState(false);
  const web = [d.signups[0]];
  return (
    <ChartFrame
      title={tx.title}
      subtitle={d.sub}
      table={seriesTable(web, d.months, locale)}
      hint={d.hint}
      locale={locale}
      controls={
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Check label={tx.point} checked={point} onChange={setPoint} />
          <Check label={tx.line} checked={line} onChange={setLine} />
          <Check label={tx.band} checked={band} onChange={setBand} />
        </div>
      }
    >
      <XY
        kind="line"
        series={web}
        label={tx.label}
        locale={locale}
        overlay={({ x, y, bw }) => (
          <g aria-hidden="true" fontSize={10}>
            {band && (
              <g data-band>
                <rect x={x(3) - bw / 2} y={M.t} width={bw * 2} height={PH} fill="var(--c2)" opacity={0.12} />
                <text x={x(3) - bw / 2 + 4} y={M.t + PH - 6} fill="var(--ink-muted)">
                  {tx.bandText}
                </text>
              </g>
            )}
            {line && (
              <g data-vline>
                <line x1={x(2)} x2={x(2)} y1={M.t} y2={M.t + PH} stroke="var(--ink-muted)" strokeDasharray="4 3" />
                <text x={x(2) + 4} y={M.t + 10} fill="var(--ink-muted)">
                  {tx.lineText}
                </text>
              </g>
            )}
            {point && (
              <g data-point>
                <circle cx={x(4)} cy={y(168)} r={9} fill="none" stroke="var(--c2)" strokeWidth={2} />
                <text x={x(4) - 8} y={y(168) - 14} textAnchor="end" fill="var(--ink)" fontWeight={700}>
                  {tx.pointText}
                </text>
              </g>
            )}
          </g>
        )}
      />
      {/* 주석은 그림 안 글이라 화면 낭독기에는 따로 알린다 */}
      <ul className="sr-only">
        {point && <li>{tx.srPoint}</li>}
        {line && <li>{tx.srLine}</li>}
        {band && <li>{tx.srBand}</li>}
      </ul>
      <Status>{point || line || band ? tx.onNote : tx.offNote}</Status>
    </ChartFrame>
  );
}

/* ───────── 기준선 ───────── */

const REF_TEXT = {
  ko: {
    title: "웹 월 가입자와 목표",
    targetLabel: ["목표선 ", "명"],
    avg: "평균선",
    label: "웹 월 가입자 막대 차트",
    target: "목표 ",
    mean: "평균 ",
  },
  en: {
    title: "Monthly web sign-ups vs. target",
    targetLabel: ["Target line: ", ""],
    avg: "Average line",
    label: "Monthly web sign-ups bar chart",
    target: "Target ",
    mean: "Average ",
    status: (t: number, over: number, mean: string | null) => `${over} ${over === 1 ? "month" : "months"} at or above the target of ${t}.${mean != null ? ` Average ${mean}.` : ""} Unlike ticks, a reference line draws one meaningful value (a target, average or limit) as a dashed line.`,
  },
};

export function ReferenceLine({ locale = "ko" }: { locale?: Locale }) {
  const tx = REF_TEXT[locale];
  const d = DATA[locale];
  const [target, setTarget] = useState(150);
  const [avg, setAvg] = useState(false);
  const web = [d.signups[0]];
  const vals = web[0].values as number[];
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const over = vals.filter((v) => v >= target).length;
  return (
    <ChartFrame
      title={tx.title}
      subtitle={d.sub}
      table={seriesTable(web, d.months, locale)}
      hint={d.hint}
      locale={locale}
      controls={
        <>
          <label className="text-sm font-bold text-ink-muted">
            {tx.targetLabel[0]}
            {target}
            {tx.targetLabel[1]}
            <input type="range" min={100} max={190} step={5} value={target} onChange={(e) => setTarget(Number(e.target.value))} className="mt-1 block w-56 max-w-full accent-accent" />
          </label>
          <Check label={tx.avg} checked={avg} onChange={setAvg} />
        </>
      }
    >
      <XY
        kind="bar"
        series={web}
        yMax={200}
        label={tx.label}
        locale={locale}
        overlay={({ y }) => (
          <g aria-hidden="true" fontSize={10} fontWeight={700}>
            <g data-target>
              <line x1={M.l} x2={M.l + PW} y1={y(target)} y2={y(target)} stroke="var(--c2)" strokeWidth={2} strokeDasharray="6 4" />
              <text x={M.l + 4} y={y(target) - 4} fill="var(--c2)">
                {tx.target}
                {target}
              </text>
            </g>
            {avg && (
              <g data-avg>
                <line x1={M.l} x2={M.l + PW} y1={y(mean)} y2={y(mean)} stroke="var(--ink-muted)" strokeWidth={1.5} />
                <text x={M.l + PW} y={y(mean) - 4} textAnchor="end" fill="var(--ink-muted)">
                  {tx.mean}
                  {fmt(mean)}
                </text>
              </g>
            )}
          </g>
        )}
      />
      {locale === "en" ? (
        <Status>{REF_TEXT.en.status(target, over, avg ? fmt(mean) : null)}</Status>
      ) : (
        <Status>
          목표 {target}명을 넘은 달 {over}개.{avg && ` 평균 ${fmt(mean)}명.`} 기준선은 눈금과 달리 의미 있는 값 하나(목표·평균·한계)를 점선으로 그어요.
        </Status>
      )}
    </ChartFrame>
  );
}

/* ───────── 차트 색 팔레트 ───────── */

const SEQ = ["#dbe9fb", "#a9cbf5", "#6ea8ec", "#3381dd", "#0b5cb8", "#06386f"];
const SEQ_DARK = ["#16263c", "#1e3d66", "#2a5c99", "#3f80cc", "#6ea8ff", "#b5d3ff"];

const PALETTE_TEXT = {
  ko: {
    catTitle: "채널별 월 가입자",
    seqTitle: "웹 월 가입자 — 진하기",
    divTitle: "웹 가입자 전달 대비 증감",
    sub: "2026년 · 단위 명",
    divHead: ["월", "증감(명)"],
    seg: "팔레트",
    cat: "범주형",
    seq: "순차형",
    div: "발산형",
    focus: "강조",
    barLabel: (cat: boolean) => `채널별 월 가입자 막대 차트, ${cat ? "범주형 색" : "웹만 강조색"}`,
    seqLabel: (items: string) => `웹 월 가입자를 한 색의 진하기로: ${items}`,
    seqItem: (m: string, v: number) => `${m} ${v}명`,
    divLabel: (items: string) => `웹 가입자 전달 대비 증감: ${items}`,
    divItem: (m: string, d: string) => `${m} ${d}명`,
    catNote: "범주형: 순서 없는 범주(채널)를 서로 다른 색으로. 색이 많을수록 구별이 어려워요.",
    seqNote: "순차형: 순서가 있는 값을 한 색의 밝기 단계로 — 값이 클수록 바탕과 차이가 커져요(밝은 바탕에선 진하게, 어두운 바탕에선 밝게).",
    divNote: "발산형: 가운데(0) 기준으로 양쪽을 다른 색으로 — 늘면 파랑, 줄면 주황.",
    focusNote: "강조: 보일 계열 하나만 색, 나머지는 회색으로(GSS 'focus chart').",
  },
  en: {
    catTitle: "Monthly sign-ups by channel",
    seqTitle: "Monthly web sign-ups — intensity",
    divTitle: "Web sign-ups, change from previous month",
    sub: "2026 · people",
    divHead: ["Month", "Change (people)"],
    seg: "Palette",
    cat: "Categorical",
    seq: "Sequential",
    div: "Diverging",
    focus: "Focus",
    barLabel: (cat: boolean) => `Monthly sign-ups by channel bar chart, ${cat ? "categorical colors" : "only web in the accent color"}`,
    seqLabel: (items: string) => `Monthly web sign-ups as shades of one color: ${items}`,
    seqItem: (m: string, v: number) => `${m} ${v}`,
    divLabel: (items: string) => `Web sign-ups, change from previous month: ${items}`,
    divItem: (m: string, d: string) => `${m} ${d}`,
    catNote: "Categorical: unordered categories (channels) in distinct colors. The more colors, the harder they are to tell apart.",
    seqNote: "Sequential: ordered values as lightness steps of one color — the bigger the value, the more it differs from the background (darker on light, lighter on dark).",
    divNote: "Diverging: different colors on each side of a midpoint (0) — blue for increases, orange for decreases.",
    focusNote: "Focus: color only the series to highlight and grey the rest (GSS 'focus chart').",
  },
};

export function ChartColorPalette({ locale = "ko" }: { locale?: Locale }) {
  const tx = PALETTE_TEXT[locale];
  const d = DATA[locale];
  const months = d.months;
  const [kind, setKind] = useState<"cat" | "seq" | "div" | "focus">("cat");
  const web = d.signups[0].values as number[];
  const diffs = web.map((v, i) => (i ? v - web[i - 1] : 0)).slice(1);
  return (
    <ChartFrame
      title={kind === "cat" || kind === "focus" ? tx.catTitle : kind === "seq" ? tx.seqTitle : tx.divTitle}
      subtitle={tx.sub}
      table={kind === "div" ? { head: tx.divHead, rows: diffs.map((x, i) => [months[i + 1], x]) } : seriesTable(kind === "seq" ? d.signups.slice(0, 1) : d.signups, months, locale)}
      locale={locale}
      controls={<Seg legend={tx.seg} options={[["cat", tx.cat], ["seq", tx.seq], ["div", tx.div], ["focus", tx.focus]]} value={kind} onChange={setKind} />}
    >
      {(kind === "cat" || kind === "focus") && (
        <XY kind="bar" series={d.signups} colors={kind === "focus" ? ["var(--c1)", "var(--ink-muted)", "var(--ink-muted)"] : undefined} legend={kind === "cat"} label={tx.barLabel(kind === "cat")} locale={locale} />
      )}
      {kind === "seq" && (
        <ChartSvg viewBox="0 0 340 90" className="w-full" role="img" aria-label={tx.seqLabel(web.map((v, i) => tx.seqItem(months[i], v)).join(", "))}>
          {web.map((v, i) => {
            const k = Math.min(5, Math.floor(((v - 110) / 80) * 6));
            return (
              <g key={i}>
                <rect x={10 + i * 54} y={10} width={50} height={44} rx={4} fill={SEQ[k]} stroke="var(--ink-muted)" strokeOpacity={0.5} className="dark:hidden" data-seq={k} />
                <rect x={10 + i * 54} y={10} width={50} height={44} rx={4} fill={SEQ_DARK[k]} stroke="var(--ink-muted)" strokeOpacity={0.5} className="hidden dark:inline" />
                <text x={35 + i * 54} y={72} textAnchor="middle" fontSize={11} fill="var(--ink-muted)">
                  {months[i]}
                </text>
              </g>
            );
          })}
        </ChartSvg>
      )}
      {kind === "div" && (
        <ChartSvg viewBox="0 0 340 170" className="w-full" role="img" aria-label={tx.divLabel(diffs.map((x, i) => tx.divItem(months[i + 1], `${x > 0 ? "+" : ""}${x}`)).join(", "))}>
          <line x1={20} x2={330} y1={85} y2={85} stroke="var(--ink-muted)" />
          {diffs.map((x, i) => (
            <g key={i}>
              <rect x={30 + i * 60} y={x >= 0 ? 85 - x * 3 : 85} width={40} height={Math.abs(x) * 3} rx={3} fill={x >= 0 ? "var(--c1)" : "var(--c2)"} data-div={x >= 0 ? "up" : "down"} />
              <text x={50 + i * 60} y={x >= 0 ? 85 - x * 3 - 4 : 85 + Math.abs(x) * 3 + 12} textAnchor="middle" fontSize={11} fill="var(--ink)">
                {x > 0 ? "+" : ""}
                {x}
              </text>
              <text x={50 + i * 60} y={165} textAnchor="middle" fontSize={11} fill="var(--ink-muted)">
                {months[i + 1]}
              </text>
            </g>
          ))}
        </ChartSvg>
      )}
      <Status>
        {kind === "cat" && tx.catNote}
        {kind === "seq" && tx.seqNote}
        {kind === "div" && tx.divNote}
        {kind === "focus" && tx.focusNote}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 차트 대체 설명 ───────── */

const ALT_TEXT = {
  ko: {
    short: "채널별 월 가입자 막대 차트. 6월까지 웹과 앱은 늘고 매장은 제자리예요.",
    long: "1월부터 6월까지 웹은 120명에서 180명, 앱은 80명에서 165명으로 늘었고, 매장은 55~70명 사이에 머물렀어요. 6월에는 앱이 웹과 거의 같아졌어요.",
    readShort: (s: string) => `그림, ${s}`,
    readNoName: "그림 (이름 없음)",
    readLong: (s: string) => `설명: ${s}`,
    readTable: "표, 4열 7행 — 줄마다 읽을 수 있음",
    cShort: "짧은 설명 (그림 이름)",
    cLong: "긴 설명 (글)",
    cTable: "데이터 표",
    caption: "채널별 월 가입자",
    tableCaption: "채널별 월 가입자 — 데이터 표",
    readout: "화면 낭독기가 읽는 것 (흉내)",
    noName: "이름 없는 그림이에요 — 무엇을 보여 주는지 알 수 없어요.",
    shortOnly: "짧은 설명만 있으면 핵심은 알지만 값은 알 수 없어요(W3C: 복잡한 그림은 두 부분 설명).",
    full: "짧은 설명 + 긴 설명이나 데이터 표로 차트의 내용을 글로도 전해요.",
  },
  en: {
    short: "Monthly sign-ups by channel bar chart. Web and app grew through June; store stayed flat.",
    long: "From January to June, web grew from 120 to 180 people and app from 80 to 165, while store stayed between 55 and 70. By June, app had almost caught up with web.",
    readShort: (s: string) => `Image, ${s}`,
    readNoName: "Image (no name)",
    readLong: (s: string) => `Description: ${s}`,
    readTable: "Table, 4 columns, 7 rows — readable row by row",
    cShort: "Short description (image name)",
    cLong: "Long description (text)",
    cTable: "Data table",
    caption: "Monthly sign-ups by channel",
    tableCaption: "Monthly sign-ups by channel — data table",
    readout: "What a screen reader reads (simulated)",
    noName: "An unnamed image — there's no way to know what it shows.",
    shortOnly: "With only a short description you get the gist but not the values (W3C: complex images need a two-part description).",
    full: "A short description plus a long description or data table conveys the chart's content in text too.",
  },
};

export function ChartTextAlternative({ locale = "ko" }: { locale?: Locale }) {
  const tx = ALT_TEXT[locale];
  const d = DATA[locale];
  const [short, setShort] = useState(true);
  const [long, setLong] = useState(true);
  const [table, setTable] = useState(false);
  const id = useId();
  const read = [short ? tx.readShort(tx.short) : tx.readNoName, long ? tx.readLong(tx.long) : null, table ? tx.readTable : null].filter(Boolean);
  const tbl = seriesTable(d.signups, d.months, locale);
  return (
    <div className="mx-auto max-w-xl space-y-3 rounded-xl bg-surface p-4 [--c1:#0066cc] [--c2:#c2410c] [--c3:#0f766e] dark:[--c1:#5aa2ff] dark:[--c2:#fb923c] dark:[--c3:#2dd4bf]">
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <Check label={tx.cShort} checked={short} onChange={setShort} />
        <Check label={tx.cLong} checked={long} onChange={setLong} />
        <Check label={tx.cTable} checked={table} onChange={setTable} />
      </div>
      <figure>
        <figcaption className="text-base font-bold">{tx.caption}</figcaption>
        <ChartSvg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={short ? tx.short : undefined} aria-describedby={long ? `${id}-long` : undefined} data-alt-chart>
          {d.signups.map((s, si) =>
            s.values.map((v, ci) => (
              <rect key={`${si}-${ci}`} x={M.l + (PW / 6) * ci + 6 + si * 14} y={M.t + PH - ((v ?? 0) / 200) * PH} width={12} height={((v ?? 0) / 200) * PH} rx={2} fill={seriesColor(si)} />
            )),
          )}
          <line x1={M.l} x2={M.l + PW} y1={M.t + PH} y2={M.t + PH} stroke="var(--ink-muted)" />
        </ChartSvg>
        {long && (
          <p id={`${id}-long`} className="mt-2 text-sm">
            {tx.long}
          </p>
        )}
      </figure>
      {table && (
        <table className="w-full text-left text-sm tabular-nums">
          <caption className="sr-only">{tx.tableCaption}</caption>
          <thead>
            <tr>
              {tbl.head.map((h) => (
                <th key={h} scope="col" className="border-b border-line px-2 py-1">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tbl.rows.map((r) => (
              <tr key={String(r[0])}>
                {r.map((c, i) => (i ? <td key={i} className="border-b border-line px-2 py-1">{c}</td> : <th key={i} scope="row" className="border-b border-line px-2 py-1">{c}</th>))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div aria-hidden="true" data-readout className="rounded-lg border border-dashed border-line p-3 text-sm">
        <p className="font-bold text-ink-muted">{tx.readout}</p>
        <ol className="mt-1 list-decimal space-y-0.5 pl-5">
          {read.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </div>
      <Status>{!short ? tx.noName : !long && !table ? tx.shortOnly : tx.full}</Status>
    </div>
  );
}

/* ───────── 확대·이동(브러시) ───────── */

const YEAR = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
const YEAR_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const YEAR_DATA: Series[] = [
  { name: "웹", values: [120, 135, 150, 142, 168, 180, 175, 190, 205, 198, 220, 240] },
  { name: "앱", values: [80, 96, 110, 128, 140, 165, 172, 186, 200, 214, 230, 262] },
];
const YEAR_DATA_EN: Series[] = YEAR_DATA.map((s, i) => ({ ...s, name: ["Web", "App"][i] }));

const ZOOM_TEXT = {
  ko: {
    year: YEAR,
    data: YEAR_DATA,
    title: "채널별 월 가입자 — 1년",
    viewing: (a: string, b: string) => `${a}~${b} 보는 중`,
    month: "월",
    hint: "아래 두 손잡이(범위)로 볼 구간을 정해요. 키보드는 ←/→.",
    label: (a: string, b: string) => `채널별 월 가입자 선 차트, ${a}~${b}`,
    start: "시작 ",
    end: "끝 ",
    all: "전체 보기",
    status: [null, "개월 보는 중. 아래 작은 전체 그림(브러시)에서 지금 어디를 확대했는지 보여요."],
  },
  en: {
    year: YEAR_EN,
    data: YEAR_DATA_EN,
    title: "Monthly sign-ups by channel — 1 year",
    viewing: (a: string, b: string) => `Viewing ${a}–${b}`,
    month: "Month",
    hint: "Set the range to view with the two handles below. Keyboard: ←/→.",
    label: (a: string, b: string) => `Monthly sign-ups by channel line chart, ${a}–${b}`,
    start: "Start: ",
    end: "End: ",
    all: "Show all",
    status: ["Viewing ", " months. The small overview below (the brush) shows which part you've zoomed into."],
  },
};

export function ChartZoom({ locale = "ko" }: { locale?: Locale }) {
  const tx = ZOOM_TEXT[locale];
  const year = tx.year;
  const data = tx.data;
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(11);
  const labels = year.slice(from, to + 1);
  const series = data.map((s) => ({ ...s, values: s.values.slice(from, to + 1) }));
  return (
    <ChartFrame
      title={tx.title}
      subtitle={tx.viewing(year[from], year[to])}
      table={{ head: [tx.month, ...data.map((s) => s.name)], rows: year.map((m, i) => [m, ...data.map((s) => s.values[i] ?? 0)]) }}
      hint={tx.hint}
      locale={locale}
    >
      <XY kind="line" series={series} labels={labels} yMax={280} label={tx.label(year[from], year[to])} locale={locale} />
      <div className="relative mt-2 h-10 rounded-lg bg-plate" aria-hidden="true">
        <ChartSvg viewBox="0 0 120 20" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {data.map((s, si) => (
            <polyline key={si} points={(s.values as number[]).map((v, i) => `${(i / 11) * 120},${20 - (v / 280) * 20}`).join(" ")} fill="none" stroke={seriesColor(si)} strokeWidth={0.8} />
          ))}
        </ChartSvg>
        <div data-window className="absolute inset-y-0 rounded-md border-2 border-accent bg-accent/10" style={{ left: `${(from / 11) * 100}%`, width: `${((to - from) / 11) * 100}%` }} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-bold text-ink-muted">
          {tx.start}
          {year[from]}
          <input type="range" min={0} max={10} value={from} onChange={(e) => setFrom(Math.min(Number(e.target.value), to - 1))} className="mt-1 block w-full accent-accent" />
        </label>
        <label className="text-sm font-bold text-ink-muted">
          {tx.end}
          {year[to]}
          <input type="range" min={1} max={11} value={to} onChange={(e) => setTo(Math.max(Number(e.target.value), from + 1))} className="mt-1 block w-full accent-accent" />
        </label>
      </div>
      <button type="button" onClick={() => (setFrom(0), setTo(11))} className="h-9 rounded-lg border border-line px-3 text-sm font-semibold">
        {tx.all}
      </button>
      <Status>
        {tx.status[0] ?? false}
        {to - from + 1}
        {tx.status[1]}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 오차 막대 ───────── */

const SAT = [
  { name: "웹", v: 72, e: 4 },
  { name: "앱", v: 78, e: 6 },
  { name: "매장", v: 69, e: 9 },
];
const SAT_EN = SAT.map((s, i) => ({ ...s, name: ["Web", "App", "Store"][i] }));

const ERR_TEXT = {
  ko: {
    sat: SAT,
    app: "앱",
    bandTitle: "앱 만족도 추이 (추정)",
    title: "채널별 만족도 (표본 조사 추정)",
    sub: "100점 만점 · 95% 신뢰 구간",
    bandHead: ["월", "추정", "아래", "위"],
    head: ["채널", "추정", "아래", "위"],
    seg: "불확실성",
    bars: "오차 막대",
    none: "없음",
    band: "신뢰 띠(선)",
    group: "채널별 만족도 점 차트",
    point: (name: string, v: number, ci: string | null) => `${name} 만족도 ${v}점${ci ? `, 95% 신뢰 구간 ${ci}점` : ""}`,
    bandLabel: "앱 만족도 추이 선 차트, 신뢰 띠",
    barsNote: "오차 막대: 점(추정값) 위아래로 실제 값이 있을 법한 범위. 매장은 표본이 적어 범위가 넓어요 — 웹·앱·매장 차이가 범위 안이면 확실한 차이라 말하기 어려워요.",
    noneNote: "범위를 빼면 앱이 확실히 높아 보이지만, 추정값만 보여 준 거예요.",
    bandNote: "신뢰 띠: 선 둘레를 음영으로 칠해 범위를 보여요(ONS가 쓰는 방식).",
  },
  en: {
    sat: SAT_EN,
    app: "App",
    bandTitle: "App satisfaction trend (estimate)",
    title: "Satisfaction by channel (survey estimate)",
    sub: "Out of 100 · 95% confidence interval",
    bandHead: ["Month", "Estimate", "Lower", "Upper"],
    head: ["Channel", "Estimate", "Lower", "Upper"],
    seg: "Uncertainty",
    bars: "Error bars",
    none: "None",
    band: "Confidence band (line)",
    group: "Satisfaction by channel dot chart",
    point: (name: string, v: number, ci: string | null) => `${name} satisfaction ${v}${ci ? `, 95% confidence interval ${ci}` : ""}`,
    bandLabel: "App satisfaction trend line chart, confidence band",
    barsNote: "Error bars: the range above and below each point (the estimate) where the true value likely lies. Store has a small sample, so its range is wide — if the web, app and store differences fall within the ranges, you can't call them real differences.",
    noneNote: "Without the ranges, app looks clearly higher, but you're only seeing the estimates.",
    bandNote: "Confidence band: shade around the line to show the range (the way ONS does it).",
  },
};

export function ErrorBars({ locale = "ko" }: { locale?: Locale }) {
  const tx = ERR_TEXT[locale];
  const months = DATA[locale].months;
  const sat = tx.sat;
  const [mode, setMode] = useState<"bars" | "none" | "band">("bars");
  const y = (v: number) => M.t + PH - (v / 100) * PH;
  const band = PW / 3;
  const trend = [70, 72, 71, 74, 76, 78];
  const tErr = [5, 5, 4, 4, 3, 3];
  return (
    <ChartFrame
      title={mode === "band" ? tx.bandTitle : tx.title}
      subtitle={tx.sub}
      table={mode === "band" ? { head: tx.bandHead, rows: months.map((m, i) => [m, trend[i], trend[i] - tErr[i], trend[i] + tErr[i]]) } : { head: tx.head, rows: sat.map((s) => [s.name, s.v, s.v - s.e, s.v + s.e]) }}
      locale={locale}
      controls={<Seg legend={tx.seg} options={[["bars", tx.bars], ["none", tx.none], ["band", tx.band]]} value={mode} onChange={setMode} />}
    >
      {mode !== "band" ? (
        <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={tx.group}>
          <g aria-hidden="true" fontSize={11} fill="var(--ink-muted)">
            {[0, 25, 50, 75, 100].map((t) => (
              <g key={t}>
                <line x1={M.l} x2={M.l + PW} y1={y(t)} y2={y(t)} stroke="var(--line)" />
                <text x={M.l - 6} y={y(t) + 3} textAnchor="end">
                  {t}
                </text>
              </g>
            ))}
            {sat.map((s, i) => (
              <text key={s.name} x={M.l + band * (i + 0.5)} y={M.t + PH + 14} textAnchor="middle">
                {s.name}
              </text>
            ))}
          </g>
          {sat.map((s, i) => {
            const c = M.l + band * (i + 0.5);
            return (
              <g key={s.name} role="img" aria-label={tx.point(s.name, s.v, mode === "bars" ? `${s.v - s.e}${locale === "en" ? "–" : "~"}${s.v + s.e}` : null)}>
                {mode === "bars" && (
                  <g data-err stroke="var(--ink)" strokeWidth={1.5}>
                    <line x1={c} x2={c} y1={y(s.v + s.e)} y2={y(s.v - s.e)} />
                    <line x1={c - 8} x2={c + 8} y1={y(s.v + s.e)} y2={y(s.v + s.e)} />
                    <line x1={c - 8} x2={c + 8} y1={y(s.v - s.e)} y2={y(s.v - s.e)} />
                  </g>
                )}
                <circle cx={c} cy={y(s.v)} r={6} fill={seriesColor(i)} />
              </g>
            );
          })}
        </ChartSvg>
      ) : (
        <XY
          kind="line"
          series={[{ name: tx.app, values: trend }]}
          yMax={100}
          label={tx.bandLabel}
          locale={locale}
          overlay={({ x, y: yy }) => <path data-band d={`M${trend.map((v, i) => `${x(i)} ${yy(v + tErr[i])}`).join(" L")} L${[...trend].map((v, i) => `${x(i)} ${yy(v - tErr[i])}`).reverse().join(" L")} Z`} fill="var(--c1)" opacity={0.18} aria-hidden="true" />}
        />
      )}
      <Status>
        {mode === "bars" && tx.barsNote}
        {mode === "none" && tx.noneNote}
        {mode === "band" && tx.bandNote}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 스파크라인 ───────── */

const KPIS = [
  { name: "주간 가입자", unit: "명", values: [120, 132, 128, 140, 151, 149, 162, 170, 168, 181, 190, 204] },
  { name: "평균 응답 시간", unit: "ms", values: [310, 300, 305, 290, 280, 285, 270, 262, 270, 255, 250, 248] },
  { name: "환불 요청", unit: "건", values: [12, 9, 14, 11, 10, 18, 9, 8, 11, 10, 7, 8] },
];
// 영어는 단위를 숫자에 붙이지 않는 것(사람·건)이 자연스러워 이름과 단위를 바꾼다
const KPIS_EN = KPIS.map((k, i) => ({ ...k, name: ["Weekly sign-ups", "Avg response time", "Refund requests"][i], unit: ["", "ms", ""][i] }));

function Spark({ values, axes, bars, marks, label, w1, w12 }: { values: number[]; axes: boolean; bars: boolean; marks: boolean; label: string; w1: string; w12: string }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const w = axes ? 150 : 120;
  const ox = axes ? 30 : 0;
  const px = (i: number) => ox + (i / (values.length - 1)) * (120 - 4) + 2;
  const py = (v: number) => 4 + (1 - (v - min) / (max - min || 1)) * 28;
  const hi = values.indexOf(max);
  const lo = values.indexOf(min);
  return (
    <ChartSvg viewBox={`0 0 ${w} ${axes ? 48 : 36}`} className={axes ? "w-44" : "w-32"} role="img" aria-label={label}>
      {axes && (
        <g aria-hidden="true" fontSize={7} fill="var(--ink-muted)" data-axes>
          <line x1={ox} x2={ox} y1={2} y2={34} stroke="var(--line)" />
          <line x1={ox} x2={w} y1={34} y2={34} stroke="var(--line)" />
          <text x={ox - 2} y={8} textAnchor="end">
            {max}
          </text>
          <text x={ox - 2} y={34} textAnchor="end">
            {min}
          </text>
          <text x={ox} y={44}>
            {w1}
          </text>
          <text x={w} y={44} textAnchor="end">
            {w12}
          </text>
        </g>
      )}
      {bars ? (
        values.map((v, i) => <rect key={i} x={px(i) - 3} y={py(v)} width={6} height={34 - py(v)} fill="var(--c1)" opacity={0.8} />)
      ) : (
        <polyline points={values.map((v, i) => `${px(i)},${py(v)}`).join(" ")} fill="none" stroke="var(--c1)" strokeWidth={1.6} />
      )}
      {marks && (
        <g data-marks>
          <circle cx={px(hi)} cy={py(max)} r={2.6} fill="var(--c3)" />
          <circle cx={px(lo)} cy={py(min)} r={2.6} fill="var(--c2)" />
        </g>
      )}
    </ChartSvg>
  );
}

const SPARK_TEXT = {
  ko: {
    kpis: KPIS,
    title: "이번 분기 지표",
    sub: "최근 12주",
    head: "지표",
    week: (n: number) => `${n}주`,
    axes: "축 보기",
    bars: "막대 모양",
    marks: "최고·최저 점",
    label: (name: string, a: string, b: string, hi: string, lo: string) => `${name} 최근 12주 추세: ${a}에서 ${b}, 최고 ${hi}·최저 ${lo}`,
    axesNote: "축을 붙이면 자리를 차지하고 숫자가 너무 작아져요 — 스파크라인은 보통 축 없이 흐름(모양)만 보여요(패턴플라이).",
    note: "글자 크기의 작은 차트: 정확한 값보다 '오르는지 내리는지'를 숫자 옆에서 바로 보여요. 여러 개를 세로로 쌓으면 비교하기 쉬워요(CDC).",
  },
  en: {
    kpis: KPIS_EN,
    title: "This quarter's metrics",
    sub: "Last 12 weeks",
    head: "Metric",
    week: (n: number) => `Wk ${n}`,
    axes: "Show axes",
    bars: "Bar style",
    marks: "High and low points",
    label: (name: string, a: string, b: string, hi: string, lo: string) => `${name}, last 12 weeks: ${a} to ${b}, high ${hi}, low ${lo}`,
    axesNote: "Axes take up room and make the numbers too small — sparklines usually show just the trend (the shape) without axes (PatternFly).",
    note: "A word-sized chart: rather than exact values, it shows right next to the number whether it's going up or down. Stacking several vertically makes them easy to compare (CDC).",
  },
};

export function Sparkline({ locale = "ko" }: { locale?: Locale }) {
  const tx = SPARK_TEXT[locale];
  const [axes, setAxes] = useState(false);
  const [bars, setBars] = useState(false);
  const [marks, setMarks] = useState(true);
  return (
    <ChartFrame
      title={tx.title}
      subtitle={tx.sub}
      table={{ head: [tx.head, ...Array.from({ length: 12 }, (_, i) => tx.week(i + 1))], rows: tx.kpis.map((k) => [k.name, ...k.values]) }}
      locale={locale}
      controls={
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Check label={tx.axes} checked={axes} onChange={setAxes} />
          <Check label={tx.bars} checked={bars} onChange={setBars} />
          <Check label={tx.marks} checked={marks} onChange={setMarks} />
        </div>
      }
    >
      <ul className="divide-y divide-line">
        {tx.kpis.map((k) => {
          const first = k.values[0];
          const last = k.values[k.values.length - 1];
          return (
            <li key={k.name} className="flex flex-wrap items-center justify-between gap-2 py-2">
              <div>
                <p className="text-sm text-ink-muted">{k.name}</p>
                <p className="text-xl font-bold tabular-nums">
                  {fmt(last)}
                  <span className="ml-0.5 text-sm font-semibold">{k.unit}</span>
                </p>
              </div>
              <Spark values={k.values} axes={axes} bars={bars} marks={marks} w1={tx.week(1)} w12={tx.week(12)} label={tx.label(k.name, `${fmt(first)}${k.unit}`, `${fmt(last)}${k.unit}`, fmt(Math.max(...k.values)), fmt(Math.min(...k.values)))} />
            </li>
          );
        })}
      </ul>
      <Status>{axes ? tx.axesNote : tx.note}</Status>
    </ChartFrame>
  );
}

/* ───────── 작은 배수 ───────── */

const REGIONS: Series[] = [
  { name: "서울", values: [320, 340, 360, 355, 380, 410] },
  { name: "부산", values: [120, 118, 126, 140, 150, 148] },
  { name: "대구", values: [80, 92, 88, 96, 101, 99] },
  { name: "광주", values: [60, 58, 70, 66, 64, 75] },
];
const REGIONS_EN: Series[] = REGIONS.map((r, i) => ({ ...r, name: ["Seoul", "Busan", "Daegu", "Gwangju"][i] }));
const REGION_COLORS = ["var(--c1)", "var(--c2)", "var(--c3)", "#8b5cf6"];

const MULTI_TEXT = {
  ko: {
    regions: REGIONS,
    title: "지역별 월 가입자",
    month: "월",
    seg: "보기",
    one: "한 차트",
    multi: "작은 배수",
    shared: "모든 칸 같은 세로축",
    oneLabel: "지역별 월 가입자 선 차트, 네 지역을 한 차트에",
    panelLabel: (name: string, shared: boolean) => `${name} 월 가입자 작은 선 차트${shared ? ", 모든 칸 같은 세로축 0~420" : ", 칸마다 다른 세로축"}`,
    oneNote: "네 선이 한 차트에 겹쳐 작은 지역은 바닥에 눌려요.",
    sharedNote: "같은 차트를 지역마다 나눠 같은 축으로 — 크기와 모양을 칸끼리 바로 비교해요.",
    freeNote: "칸마다 축이 다르면 광주가 서울만큼 커 보여요 — 비교하려면 같은 축(ONS·EU 데이터 시각화 안내).",
  },
  en: {
    regions: REGIONS_EN,
    title: "Monthly sign-ups by region",
    month: "Month",
    seg: "View",
    one: "One chart",
    multi: "Small multiples",
    shared: "Same y-axis in every panel",
    oneLabel: "Monthly sign-ups by region line chart, four regions in one chart",
    panelLabel: (name: string, shared: boolean) => `${name} monthly sign-ups small line chart${shared ? ", same y-axis 0–420 in every panel" : ", different y-axis per panel"}`,
    oneNote: "Four lines overlap in one chart, and the smaller regions get squashed at the bottom.",
    sharedNote: "The same chart split by region on the same axis — compare size and shape across panels at a glance.",
    freeNote: "With a different axis per panel, Gwangju looks as big as Seoul — to compare, use the same axis (ONS, EU data visualization guide).",
  },
};

export function SmallMultiples({ locale = "ko" }: { locale?: Locale }) {
  const tx = MULTI_TEXT[locale];
  const months = DATA[locale].months;
  const regions = tx.regions;
  const [view, setView] = useState<"one" | "multi">("multi");
  const [shared, setShared] = useState(true);
  return (
    <ChartFrame
      title={tx.title}
      subtitle={DATA[locale].sub}
      table={{ head: [tx.month, ...regions.map((r) => r.name)], rows: months.map((m, i) => [m, ...regions.map((r) => r.values[i] ?? 0)]) }}
      locale={locale}
      controls={
        <>
          <Seg legend={tx.seg} options={[["one", tx.one], ["multi", tx.multi]]} value={view} onChange={setView} />
          {view === "multi" && <Check label={tx.shared} checked={shared} onChange={setShared} />}
        </>
      }
    >
      {view === "one" ? (
        <XY kind="line" series={regions} colors={REGION_COLORS} label={tx.oneLabel} locale={locale} />
      ) : (
        <ul data-panels className="grid gap-3 sm:grid-cols-2">
          {regions.map((r, i) => (
            <li key={r.name} className="min-w-0">
              <p className="text-sm font-bold">{r.name}</p>
              <XY kind="line" series={[r]} colors={[REGION_COLORS[i]]} yMax={shared ? 420 : undefined} grid={2} markers={false} tooltip="none" legend={false} label={tx.panelLabel(r.name, shared)} locale={locale} />
            </li>
          ))}
        </ul>
      )}
      <Status>{view === "one" ? tx.oneNote : shared ? tx.sharedNote : tx.freeNote}</Status>
    </ChartFrame>
  );
}

/* ───────── 워터폴 차트 ───────── */

const PNL = [
  { name: "원가", delta: -200 },
  { name: "인건비", delta: -120 },
  { name: "마케팅", delta: -60 },
  { name: "기타 수익", delta: 30 },
];
const PNL_EN = PNL.map((p, i) => ({ ...p, name: ["Cost", "Payroll", "Marketing", "Other income"][i] }));
const REVENUE = 500;

const FALL_TEXT = {
  ko: {
    pnl: PNL,
    revenue: "매출",
    profit: "영업이익",
    profitAxis: "영업이익",
    title: "이번 달 매출에서 영업이익까지",
    sub: "단위 백만 원",
    head: ["항목", "증감", "누계"],
    hint: "막대에 Tab, ←/→로 옮겨요.",
    colors: "늘어남·줄어듦·합계 색 구분",
    connectors: "연결선",
    group: "매출에서 영업이익까지 워터폴 차트",
    total: (name: string, to: number) => `${name} ${to}백만 원`,
    step: (name: string, delta: string, to: number) => `${name} ${delta}백만 원, 누계 ${to}`,
    selTotal: (to: number) => `${to}백만 원`,
    selStep: (delta: string, to: number) => `${delta} → 누계 ${to}`,
    note: "처음(매출)과 끝(영업이익)은 0에서 시작하는 막대, 가운데는 앞 막대 끝에서 늘고 줄어든 만큼만 떠 있어요.",
    oneColor: " 색을 하나로 하면 늘어난 것과 줄어든 것이 구별되지 않아요.",
  },
  en: {
    pnl: PNL_EN,
    revenue: "Revenue",
    profit: "Operating profit",
    // 가로축에만 쓰는 줄임 — 풀어 쓰면 옆 이름과 겹치고 판 밖으로 나간다
    profitAxis: "Op. profit",
    title: "This month: from revenue to operating profit",
    sub: "In $ thousands",
    head: ["Item", "Change", "Running total"],
    hint: "Tab to the bars, then move with ←/→.",
    colors: "Color increases, decreases and totals",
    connectors: "Connectors",
    group: "Waterfall chart from revenue to operating profit",
    total: (name: string, to: number) => `${name} $${to}K`,
    step: (name: string, delta: string, to: number) => `${name} ${delta}K, running total $${to}K`,
    selTotal: (to: number) => `$${to}K`,
    selStep: (delta: string, to: number) => `${delta} → running total ${to}`,
    note: "The first (revenue) and last (operating profit) bars start at 0; the ones in between float from the previous bar's end by just the amount added or removed.",
    oneColor: " With a single color, increases and decreases can't be told apart.",
  },
};

export function WaterfallChart({ locale = "ko" }: { locale?: Locale }) {
  const tx = FALL_TEXT[locale];
  const [colors, setColors] = useState(true);
  const [connectors, setConnectors] = useState(true);
  const { bars, end } = waterfall(REVENUE, tx.pnl);
  const all = [{ name: tx.revenue, from: 0, to: REVENUE, delta: REVENUE, total: true }, ...bars.map((b) => ({ ...b, total: false })), { name: tx.profit, from: 0, to: end, delta: end, total: true }];
  const r = useRoving(all.length);
  const band = PW / all.length;
  const y = (v: number) => M.t + PH - (v / 500) * PH;
  const fill = (b: (typeof all)[number]) => (!colors ? "var(--c1)" : b.total ? "var(--ink-muted)" : b.delta >= 0 ? "var(--c1)" : "var(--c2)");
  const sel = all[r.sel];
  // 증감 앞 부호: 한국어는 '+' 또는 '-'(숫자 그대로), 영어는 달러 표기 앞에 부호
  const signed = (d: number) => (locale === "en" ? `${d > 0 ? "+" : d < 0 ? "−" : ""}$${Math.abs(d)}` : `${d > 0 ? "+" : ""}${d}`);
  return (
    <ChartFrame
      title={tx.title}
      subtitle={tx.sub}
      table={{ head: tx.head, rows: all.map((b) => [b.name, b.total ? "—" : b.delta, b.to]) }}
      hint={tx.hint}
      locale={locale}
      controls={
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Check label={tx.colors} checked={colors} onChange={setColors} />
          <Check label={tx.connectors} checked={connectors} onChange={setConnectors} />
        </div>
      }
    >
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={tx.group} onKeyDown={r.onKeyDown}>
        <g aria-hidden="true" fontSize={11} fill="var(--ink-muted)">
          {[0, 250, 500].map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + PW} y1={y(t)} y2={y(t)} stroke="var(--line)" />
              <text x={M.l - 6} y={y(t) + 3} textAnchor="end">
                {t}
              </text>
            </g>
          ))}
          {all.map((b, i) => (
            // 이름이 길어 좁은 화면에서 겹치지 않게 두 줄로 엇갈려 놓는다
            <text key={b.name} x={M.l + band * (i + 0.5)} y={M.t + PH + (i % 2 ? 26 : 13)} textAnchor="middle">
              {i === all.length - 1 ? tx.profitAxis : b.name}
            </text>
          ))}
        </g>
        {all.map((b, i) => {
          const top = Math.max(b.from, b.to);
          const bottom = Math.min(b.from, b.to);
          const x = M.l + band * i + band * 0.15;
          return (
            <g key={b.name}>
              <rect x={x} y={y(top)} width={band * 0.7} height={y(bottom) - y(top)} rx={2} fill={fill(b)} stroke={r.sel === i ? "var(--ink)" : "none"} strokeWidth={2} aria-label={b.total ? tx.total(b.name, b.to) : tx.step(b.name, signed(b.delta), b.to)} {...r.item(i)} className="cursor-pointer outline-none" />
              {connectors && i < all.length - 1 && <line data-connector x1={x + band * 0.7} x2={x + band} y1={y(b.to)} y2={y(b.to)} stroke="var(--ink-muted)" strokeDasharray="2 2" aria-hidden="true" />}
            </g>
          );
        })}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {sel.name}: {sel.total ? tx.selTotal(sel.to) : tx.selStep(`${sel.delta > 0 ? "+" : ""}${sel.delta}`, sel.to)}
      </p>
      <Status>
        {tx.note}
        {colors ? "" : tx.oneColor}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 생키 다이어그램 ───────── */

const SOURCES = [
  { name: "검색", v: 500 },
  { name: "광고", v: 300 },
  { name: "SNS", v: 200 },
];
const RESULTS = ["가입", "둘러보고 떠남", "바로 떠남"]; // 좁은 화면에서도 오른쪽 이름이 잘리지 않게 노드를 왼쪽으로 당겨 둔다
const SOURCES_EN = SOURCES.map((s, i) => ({ ...s, name: ["Search", "Ads", "Social"][i] }));
const RESULTS_EN = ["Signed up", "Browsed, left", "Bounced"];
const FLOWS = [
  [200, 200, 100],
  [60, 120, 120],
  [40, 60, 100],
];

const SANKEY_TEXT = {
  ko: {
    sources: SOURCES,
    results: RESULTS,
    title: "방문 경로에서 결과까지",
    sub: "이번 달 방문 1,000명",
    path: "경로",
    hint: "흐름에 Tab, ←/→로 다른 흐름을 골라요.",
    values: "노드에 값 표시",
    group: "방문 경로에서 결과까지 생키 다이어그램",
    flow: (s: string, t: string, v: number) => `${s} → ${t}: ${v}명`,
    unit: "명",
    note: "띠 두께가 사람 수예요. 검색으로 온 사람이 가장 많이 가입했고, SNS는 절반이 바로 떠났어요.",
  },
  en: {
    sources: SOURCES_EN,
    results: RESULTS_EN,
    title: "From visit source to outcome",
    sub: "1,000 visits this month",
    path: "Source",
    hint: "Tab to a link, then pick another link with ←/→.",
    values: "Show values on nodes",
    group: "Sankey diagram from visit source to outcome",
    flow: (s: string, t: string, v: number) => `${s} → ${t}: ${v}`,
    unit: "",
    note: "Link width is the number of people. Visitors from search signed up the most, and half of social visitors bounced.",
  },
};

export function SankeyDiagram({ locale = "ko" }: { locale?: Locale }) {
  const tx = SANKEY_TEXT[locale];
  const sources = tx.sources;
  const results = tx.results;
  const [values, setValues] = useState(true);
  const links = FLOWS.flatMap((row, s) => row.map((v, t) => ({ s, t, v })));
  const r = useRoving(links.length);
  const scale = 0.17; // 1명 = 0.17px
  const gap = 12;
  const srcY: number[] = [];
  const dstY: number[] = [];
  sources.reduce((acc, s, i) => ((srcY[i] = acc), acc + s.v * scale + gap), 10);
  const dstTotals = results.map((_, t) => FLOWS.reduce((a, row) => a + row[t], 0));
  dstTotals.reduce((acc, v, i) => ((dstY[i] = acc), acc + v * scale + gap), 10);
  // 노드 안에서 링크가 차지하는 자리(위에서부터 차례로)
  const sOff = sources.map(() => 0);
  const tOff = results.map(() => 0);
  const paths = links.map((l) => {
    const h = l.v * scale;
    const y0 = srcY[l.s] + sOff[l.s] + h / 2;
    const y1 = dstY[l.t] + tOff[l.t] + h / 2;
    sOff[l.s] += h;
    tOff[l.t] += h;
    return { ...l, h, y0, y1 };
  });
  const sel = links[r.sel];
  return (
    <ChartFrame
      title={tx.title}
      subtitle={tx.sub}
      table={{ head: [tx.path, ...results], rows: sources.map((s, i) => [s.name, ...FLOWS[i]]) }}
      hint={tx.hint}
      locale={locale}
      controls={<Check label={tx.values} checked={values} onChange={setValues} />}
    >
      <ChartSvg viewBox="0 0 340 210" className="w-full" role="group" aria-label={tx.group} onKeyDown={r.onKeyDown}>
        {paths.map((p, i) => (
          <path
            key={i}
            d={`M70 ${p.y0} C130 ${p.y0} 130 ${p.y1} 190 ${p.y1}`}
            fill="none"
            stroke={seriesColor(p.s)}
            strokeWidth={Math.max(1, p.h)}
            strokeOpacity={r.sel === i ? 0.75 : 0.28}
            aria-label={tx.flow(sources[p.s].name, results[p.t], p.v)}
            {...r.item(i)}
            className="cursor-pointer outline-none"
          />
        ))}
        <g aria-hidden="true" fontSize={11}>
          {sources.map((s, i) => (
            <g key={s.name}>
              <rect x={60} y={srcY[i]} width={10} height={s.v * scale} fill={seriesColor(i)} />
              <text x={54} y={srcY[i] + (s.v * scale) / 2 + (values ? -2 : 4)} textAnchor="end" fill="var(--ink)">
                {s.name}
                {values && (
                  <tspan x={54} dy="1.2em">
                    {s.v}
                  </tspan>
                )}
              </text>
            </g>
          ))}
          {results.map((t, i) => (
            <g key={t}>
              <rect x={190} y={dstY[i]} width={10} height={dstTotals[i] * scale} fill="var(--ink-muted)" />
              <text x={206} y={dstY[i] + (dstTotals[i] * scale) / 2 + (values ? -2 : 4)} fill="var(--ink)">
                {t}
                {values && (
                  <tspan x={206} dy="1.2em">
                    {dstTotals[i]}
                  </tspan>
                )}
              </text>
            </g>
          ))}
        </g>
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {sources[sel.s].name} → {results[sel.t]}: {sel.v}
        {tx.unit}
      </p>
      <Status>{tx.note}</Status>
    </ChartFrame>
  );
}

/* ───────── 드릴다운 ───────── */

const QUARTERS = [
  { name: "1분기", months: [["1월", 260], ["2월", 289], ["3월", 324]] },
  { name: "2분기", months: [["4월", 325], ["5월", 370], ["6월", 415]] },
  { name: "3분기", months: [["7월", 401], ["8월", 436], ["9월", 470]] },
  { name: "4분기", months: [["10월", 476], ["11월", 512], ["12월", 560]] },
] as const;
const QUARTERS_EN = [
  { name: "Q1", months: [["Jan", 260], ["Feb", 289], ["Mar", 324]] },
  { name: "Q2", months: [["Apr", 325], ["May", 370], ["Jun", 415]] },
  { name: "Q3", months: [["Jul", 401], ["Aug", 436], ["Sep", 470]] },
  { name: "Q4", months: [["Oct", 476], ["Nov", 512], ["Dec", 560]] },
] as const;

const DRILL_TEXT = {
  ko: {
    quarters: QUARTERS,
    title: "올해 가입자",
    sub: "단위 명",
    quarter: "분기",
    month: "월",
    count: "가입자(명)",
    hintTop: "막대를 누르거나 Enter로 그 분기의 달별로 파고들어요.",
    hintDown: "‘올해’로 돌아가 위 단계로 올라가요.",
    nav: "파고든 경로",
    year: "올해",
    topHead: "분기별 합계",
    qHead: (q: string) => `${q} 달별`,
    topLabel: "분기별 가입자 막대 차트",
    qLabel: (q: string) => `${q} 달별 가입자 막대 차트`,
    bar: (name: string, v: string, top: boolean) => `${name} ${v}명${top ? " — 달별로 보기" : ""}`,
    topNote: "가장 높은 단계(분기)에서 시작해요. 막대를 고르면 아래 단계(달)로 내려가요.",
    qNote: (q: string) => `${q}의 달별 값이에요. 경로의 ‘올해’로 위 단계로 돌아가요.`,
  },
  en: {
    quarters: QUARTERS_EN,
    title: "Sign-ups this year",
    sub: "People",
    quarter: "Quarter",
    month: "Month",
    count: "Sign-ups (people)",
    hintTop: "Click a bar or press Enter to drill into that quarter by month.",
    hintDown: "Go back to ‘This year’ to move up a level.",
    nav: "Drill-down path",
    year: "This year",
    topHead: "Totals by quarter",
    qHead: (q: string) => `${q} by month`,
    topLabel: "Sign-ups by quarter bar chart",
    qLabel: (q: string) => `${q} sign-ups by month bar chart`,
    bar: (name: string, v: string, top: boolean) => `${name}, ${v}${top ? " — view by month" : ""}`,
    topNote: "It starts at the highest level (quarters). Choose a bar to go down a level (months).",
    qNote: (q: string) => `${q} values by month. Use ‘This year’ in the path to go back up.`,
  },
};

export function DrillDown({ locale = "ko" }: { locale?: Locale }) {
  const tx = DRILL_TEXT[locale];
  const quarters: readonly { name: string; months: readonly (readonly [string, number])[] }[] = tx.quarters;
  const [q, setQ] = useState<number | null>(null);
  const head = useRef<HTMLParagraphElement>(null);
  const rows = q == null ? quarters.map((x) => [x.name, x.months.reduce((a, m) => a + m[1], 0)] as const) : quarters[q].months;
  const max = q == null ? 1800 : 600;
  const band = PW / rows.length;
  const y = (v: number) => M.t + PH - (v / max) * PH;
  const r = useRoving(rows.length);
  const go = (next: number | null) => {
    setQ(next);
    r.setSel(0);
    requestAnimationFrame(() => head.current?.focus());
  };
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (q == null && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      go(r.sel);
      return;
    }
    r.onKeyDown(e);
  };
  return (
    <ChartFrame
      title={tx.title}
      subtitle={tx.sub}
      table={{ head: [q == null ? tx.quarter : tx.month, tx.count], rows: rows.map((x) => [x[0], x[1]]) }}
      hint={q == null ? tx.hintTop : tx.hintDown}
      locale={locale}
    >
      <nav aria-label={tx.nav} className="text-sm">
        <ol className="flex gap-1">
          <li>
            {q == null ? (
              <span aria-current="page" className="font-bold">
                {tx.year}
              </span>
            ) : (
              <button type="button" onClick={() => go(null)} className="font-semibold text-accent underline-offset-4 hover:underline">
                {tx.year}
              </button>
            )}
          </li>
          {q != null && (
            <li aria-current="page" className="font-bold">
              <span aria-hidden="true">› </span>
              {quarters[q].name}
            </li>
          )}
        </ol>
      </nav>
      <p ref={head} tabIndex={-1} className="text-sm font-semibold outline-none">
        {q == null ? tx.topHead : tx.qHead(quarters[q].name)}
      </p>
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={q == null ? tx.topLabel : tx.qLabel(quarters[q].name)} onKeyDown={onKey}>
        <g aria-hidden="true" fontSize={11} fill="var(--ink-muted)">
          {[0, max / 2, max].map((t) => (
            <g key={t}>
              <line x1={M.l} x2={M.l + PW} y1={y(t)} y2={y(t)} stroke="var(--line)" />
              <text x={M.l - 6} y={y(t) + 3} textAnchor="end">
                {fmt(t)}
              </text>
            </g>
          ))}
          {rows.map((x, i) => (
            <text key={x[0]} x={M.l + band * (i + 0.5)} y={M.t + PH + 14} textAnchor="middle">
              {x[0]}
            </text>
          ))}
        </g>
        {rows.map((x, i) => (
          <rect
            key={x[0]}
            x={M.l + band * i + band * 0.2}
            y={y(x[1])}
            width={band * 0.6}
            height={M.t + PH - y(x[1])}
            rx={3}
            fill="var(--c1)"
            stroke={r.sel === i ? "var(--ink)" : "none"}
            strokeWidth={2}
            {...r.item(i)}
            role={q == null ? "button" : "img"}
            aria-label={tx.bar(x[0], fmt(x[1]), q == null)}
            onClick={() => (q == null ? go(i) : r.setSel(i))}
            className="cursor-pointer outline-none"
          />
        ))}
      </ChartSvg>
      <Status>{q == null ? tx.topNote : tx.qNote(quarters[q].name)}</Status>
    </ChartFrame>
  );
}
