"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChartFrame, ChartSvg, keyHint, Legend, M, MONTHS, PH, PW, SIGNUPS, seriesColor, seriesTable, W, H, XY, type Series } from "./chartKit";
import { fmt, waterfall } from "./chartMath";
import { Check, Status, useRoving } from "./DataViz";
import { Seg } from "./Layouts";
import { Select } from "./MotionMore";

// T-18 묶음 2: 차트 구성(축·격자선·범례·레이블·툴팁·주석·기준선·색·대체 설명·확대·오차 막대·작은 배수·드릴다운)과
// 차트 종류 셋(스파크라인·워터폴·생키). 데이터는 모두 지어낸 예시이고, 차트는 SVG로 직접 그린다.

const STORE: Series[] = [SIGNUPS[2]];

/* ───────── 축 ───────── */

export function ChartAxis() {
  const [zero, setZero] = useState(true);
  const [titles, setTitles] = useState(false);
  const [ticks, setTicks] = useState(4);
  return (
    <ChartFrame
      title="매장 월 가입자"
      subtitle="2026년 1~6월 · 단위 명"
      table={seriesTable(STORE)}
      hint={keyHint}
      controls={
        <>
          <Seg legend="세로축 시작" options={[["zero", "0부터"], ["cut", "잘라서"]]} value={zero ? "zero" : "cut"} onChange={(v) => setZero(v === "zero")} />
          <Select label="눈금 수(대략)" value={ticks} options={[2, 4, 6].map((n) => ({ value: n, label: `${n}칸` }))} onChange={setTicks} />
          <Check label="축 제목" checked={titles} onChange={setTitles} />
        </>
      }
    >
      <XY kind="bar" series={STORE} zero={zero} grid={ticks} axisTitles={titles} label={`매장 월 가입자 막대 차트, 세로축 ${zero ? "0부터" : "잘라서 시작"}`} />
      <Status>{zero ? "0부터: 4월 55명과 6월 70명의 막대 길이 차이가 실제 차이(약 1.3배)와 맞아요." : "잘라서 시작: 같은 값인데 6월 막대가 4월보다 몇 배나 길어 보여요 — 막대는 0에서 시작해요."}</Status>
    </ChartFrame>
  );
}

/* ───────── 격자선 ───────── */

export function Gridlines() {
  const [n, setN] = useState(4);
  const [v, setV] = useState(false);
  return (
    <ChartFrame
      title="채널별 월 가입자 추이"
      subtitle="2026년 1~6월 · 단위 명"
      table={seriesTable(SIGNUPS)}
      hint={keyHint}
      controls={
        <>
          <Select label="가로 격자선" value={n} options={[0, 2, 4, 10].map((x) => ({ value: x, label: x ? `약 ${x}줄` : "없음" }))} onChange={setN} />
          <Check label="세로 격자선" checked={v} onChange={setV} />
        </>
      }
    >
      <XY kind="line" series={SIGNUPS} grid={n} vgrid={v} label="채널별 월 가입자 선 차트" />
      <Status>
        {n === 0 && "격자선이 없으면 축에서 먼 점의 값을 어림하기 어려워요."}
        {n === 2 && "격자선이 적으면 값 어림이 거칠어요."}
        {n === 4 && "격자선 몇 줄이면 값을 어림하면서도 데이터가 앞에 보여요."}
        {n === 10 && "격자선이 너무 많으면 선보다 격자가 눈에 띄어요 — GSS는 최대 10줄."}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 범례 ───────── */

export function ChartLegend() {
  const [hidden, setHidden] = useState<Set<number>>(new Set());
  const [dim, setDim] = useState<number | null>(null);
  const [pos, setPos] = useState<"bottom" | "top" | "direct">("bottom");
  const toggle = (i: number) => {
    const next = new Set(hidden);
    if (next.has(i)) next.delete(i);
    else if (next.size < SIGNUPS.length - 1) next.add(i); // 하나는 남긴다
    setHidden(next);
  };
  const legend = <Legend series={SIGNUPS} hidden={hidden} onToggle={toggle} onFocusSeries={setDim} />;
  return (
    <ChartFrame
      title="채널별 월 가입자 추이"
      subtitle="2026년 1~6월 · 단위 명"
      table={seriesTable(SIGNUPS)}
      hint="범례 항목을 누르면 그 계열을 숨기거나 보여요. 올리거나 초점을 두면 나머지가 흐려져요."
      controls={<Seg legend="이름 붙이기" options={[["bottom", "범례 아래"], ["top", "범례 위"], ["direct", "선 끝에 직접"]]} value={pos} onChange={setPos} />}
    >
      {pos === "top" && <div className="mb-2">{legend}</div>}
      <XY kind="line" series={SIGNUPS} hidden={hidden} dim={dim} endLabels={pos === "direct"} legend={false} label="채널별 월 가입자 선 차트" />
      {pos === "bottom" && <div className="mt-2">{legend}</div>}
      <Status>
        {pos === "direct" ? "선 끝에 이름을 바로 붙이면 범례와 선을 오가며 색을 맞출 필요가 없어요(카본: 되도록 범례 대신 직접)." : hidden.size ? `${[...hidden].map((i) => SIGNUPS[i].name).join("·")} 숨김 — 범례로 계열을 골라 볼 수 있어요.` : "범례는 색이 무엇을 뜻하는지 알려요. 넓은 화면은 아래, 휴대폰은 위에 두라는 지침도 있어요(머티리얼)."}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 데이터 레이블 ───────── */

export function DataLabel() {
  const [kind, setKind] = useState<"bar" | "line">("bar");
  const [labels, setLabels] = useState(true);
  const series = kind === "bar" ? SIGNUPS.slice(0, 1) : SIGNUPS;
  return (
    <ChartFrame
      title="채널별 월 가입자"
      subtitle="2026년 1~6월 · 단위 명"
      table={seriesTable(series)}
      hint={keyHint}
      controls={
        <>
          <Seg legend="차트" options={[["bar", "막대"], ["line", "선"]]} value={kind} onChange={setKind} />
          <Check label={kind === "bar" ? "막대 위에 값" : "점 위 값 + 선 끝 이름"} checked={labels} onChange={setLabels} />
        </>
      }
    >
      <XY kind={kind} series={series} dataLabels={labels} endLabels={labels && kind === "line"} legend={!(labels && kind === "line")} label={`채널별 월 가입자 ${kind === "bar" ? "막대" : "선"} 차트`} />
      <Status>{labels ? (kind === "line" ? "선 끝 이름이 범례를 대신하고, 값이 점 위에 바로 있어요. 점이 많으면 글이 겹쳐요 — 그때는 고른 점만." : "값을 막대 위에 적으면 눈금을 따라가지 않아도 정확한 수를 읽어요.") : "레이블이 없으면 값은 눈금과 툴팁으로 어림해요."}</Status>
    </ChartFrame>
  );
}

/* ───────── 차트 툴팁 ───────── */

export function ChartTooltip() {
  const [mode, setMode] = useState<"item" | "axis">("axis");
  return (
    <ChartFrame
      title="채널별 월 가입자 추이"
      subtitle="2026년 1~6월 · 단위 명"
      table={seriesTable(SIGNUPS)}
      hint={keyHint}
      controls={<Seg legend="툴팁" options={[["item", "항목 하나"], ["axis", "축(같은 달 모두)"]]} value={mode} onChange={setMode} />}
    >
      <XY kind="line" series={SIGNUPS} tooltip={mode} label="채널별 월 가입자 선 차트" />
      <Status>{mode === "axis" ? "축 툴팁: 세로 점선(십자선)이 달을 따라가고 그 달의 세 계열 값을 한 번에 보여요." : "항목 툴팁: 고른 점 하나의 값만 보여요."} 점을 누르면 툴팁이 고정되고(마우스 없이도 읽게), Esc로 닫혀요.</Status>
    </ChartFrame>
  );
}

/* ───────── 주석 ───────── */

export function ChartAnnotation() {
  const [point, setPoint] = useState(true);
  const [line, setLine] = useState(false);
  const [band, setBand] = useState(false);
  const web = [SIGNUPS[0]];
  return (
    <ChartFrame
      title="웹 월 가입자"
      subtitle="2026년 1~6월 · 단위 명"
      table={seriesTable(web)}
      hint={keyHint}
      controls={
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Check label="점 주석 (5월)" checked={point} onChange={setPoint} />
          <Check label="선 주석 (3월 개편)" checked={line} onChange={setLine} />
          <Check label="범위 주석 (4~5월)" checked={band} onChange={setBand} />
        </div>
      }
    >
      <XY
        kind="line"
        series={web}
        label="웹 월 가입자 선 차트"
        overlay={({ x, y, bw }) => (
          <g aria-hidden="true" fontSize={10}>
            {band && (
              <g data-band>
                <rect x={x(3) - bw / 2} y={M.t} width={bw * 2} height={PH} fill="var(--c2)" opacity={0.12} />
                <text x={x(3) - bw / 2 + 4} y={M.t + PH - 6} fill="var(--ink-muted)">
                  봄 행사 기간
                </text>
              </g>
            )}
            {line && (
              <g data-vline>
                <line x1={x(2)} x2={x(2)} y1={M.t} y2={M.t + PH} stroke="var(--ink-muted)" strokeDasharray="4 3" />
                <text x={x(2) + 4} y={M.t + 10} fill="var(--ink-muted)">
                  앱 개편
                </text>
              </g>
            )}
            {point && (
              <g data-point>
                <circle cx={x(4)} cy={y(168)} r={9} fill="none" stroke="var(--c2)" strokeWidth={2} />
                <text x={x(4) - 8} y={y(168) - 14} textAnchor="end" fill="var(--ink)" fontWeight={700}>
                  할인 메일 발송
                </text>
              </g>
            )}
          </g>
        )}
      />
      {/* 주석은 그림 안 글이라 화면 낭독기에는 따로 알린다 */}
      <ul className="sr-only">
        {point && <li>주석: 5월 할인 메일 발송</li>}
        {line && <li>주석: 3월 앱 개편</li>}
        {band && <li>주석: 4~5월 봄 행사 기간</li>}
      </ul>
      <Status>{point || line || band ? "주석은 '왜 이렇게 됐는지'를 차트 위에 짧게 적어요 — ONS는 50자 안팎(10~12낱말)을 권해요." : "주석이 없으면 5월에 왜 뛰었는지 알 수 없어요."}</Status>
    </ChartFrame>
  );
}

/* ───────── 기준선 ───────── */

export function ReferenceLine() {
  const [target, setTarget] = useState(150);
  const [avg, setAvg] = useState(false);
  const web = [SIGNUPS[0]];
  const vals = web[0].values as number[];
  const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
  const over = vals.filter((v) => v >= target).length;
  return (
    <ChartFrame
      title="웹 월 가입자와 목표"
      subtitle="2026년 1~6월 · 단위 명"
      table={seriesTable(web)}
      hint={keyHint}
      controls={
        <>
          <label className="text-sm font-bold text-ink-muted">
            목표선 {target}명
            <input type="range" min={100} max={190} step={5} value={target} onChange={(e) => setTarget(Number(e.target.value))} className="mt-1 block w-56 max-w-full accent-accent" />
          </label>
          <Check label="평균선" checked={avg} onChange={setAvg} />
        </>
      }
    >
      <XY
        kind="bar"
        series={web}
        yMax={200}
        label="웹 월 가입자 막대 차트"
        overlay={({ y }) => (
          <g aria-hidden="true" fontSize={10} fontWeight={700}>
            <g data-target>
              <line x1={M.l} x2={M.l + PW} y1={y(target)} y2={y(target)} stroke="var(--c2)" strokeWidth={2} strokeDasharray="6 4" />
              <text x={M.l + 4} y={y(target) - 4} fill="var(--c2)">
                목표 {target}
              </text>
            </g>
            {avg && (
              <g data-avg>
                <line x1={M.l} x2={M.l + PW} y1={y(mean)} y2={y(mean)} stroke="var(--ink-muted)" strokeWidth={1.5} />
                <text x={M.l + PW} y={y(mean) - 4} textAnchor="end" fill="var(--ink-muted)">
                  평균 {fmt(mean)}
                </text>
              </g>
            )}
          </g>
        )}
      />
      <Status>
        목표 {target}명을 넘은 달 {over}개.{avg && ` 평균 ${fmt(mean)}명.`} 기준선은 눈금과 달리 의미 있는 값 하나(목표·평균·한계)를 점선으로 그어요.
      </Status>
    </ChartFrame>
  );
}

/* ───────── 차트 색 팔레트 ───────── */

const SEQ = ["#dbe9fb", "#a9cbf5", "#6ea8ec", "#3381dd", "#0b5cb8", "#06386f"];
const SEQ_DARK = ["#16263c", "#1e3d66", "#2a5c99", "#3f80cc", "#6ea8ff", "#b5d3ff"];

export function ChartColorPalette() {
  const [kind, setKind] = useState<"cat" | "seq" | "div" | "focus">("cat");
  const web = SIGNUPS[0].values as number[];
  const diffs = web.map((v, i) => (i ? v - web[i - 1] : 0)).slice(1);
  return (
    <ChartFrame
      title={kind === "cat" || kind === "focus" ? "채널별 월 가입자" : kind === "seq" ? "웹 월 가입자 — 진하기" : "웹 가입자 전달 대비 증감"}
      subtitle="2026년 · 단위 명"
      table={kind === "div" ? { head: ["월", "증감(명)"], rows: diffs.map((d, i) => [MONTHS[i + 1], d]) } : seriesTable(kind === "seq" ? SIGNUPS.slice(0, 1) : SIGNUPS)}
      controls={<Seg legend="팔레트" options={[["cat", "범주형"], ["seq", "순차형"], ["div", "발산형"], ["focus", "강조"]]} value={kind} onChange={setKind} />}
    >
      {(kind === "cat" || kind === "focus") && (
        <XY kind="bar" series={SIGNUPS} colors={kind === "focus" ? ["var(--c1)", "var(--ink-muted)", "var(--ink-muted)"] : undefined} legend={kind === "cat"} label={`채널별 월 가입자 막대 차트, ${kind === "cat" ? "범주형 색" : "웹만 강조색"}`} />
      )}
      {kind === "seq" && (
        <ChartSvg viewBox="0 0 340 90" className="w-full" role="img" aria-label={`웹 월 가입자를 한 색의 진하기로: ${web.map((v, i) => `${MONTHS[i]} ${v}명`).join(", ")}`}>
          {web.map((v, i) => {
            const k = Math.min(5, Math.floor(((v - 110) / 80) * 6));
            return (
              <g key={i}>
                <rect x={10 + i * 54} y={10} width={50} height={44} rx={4} fill={SEQ[k]} stroke="var(--ink-muted)" strokeOpacity={0.5} className="dark:hidden" data-seq={k} />
                <rect x={10 + i * 54} y={10} width={50} height={44} rx={4} fill={SEQ_DARK[k]} stroke="var(--ink-muted)" strokeOpacity={0.5} className="hidden dark:inline" />
                <text x={35 + i * 54} y={72} textAnchor="middle" fontSize={11} fill="var(--ink-muted)">
                  {MONTHS[i]}
                </text>
              </g>
            );
          })}
        </ChartSvg>
      )}
      {kind === "div" && (
        <ChartSvg viewBox="0 0 340 170" className="w-full" role="img" aria-label={`웹 가입자 전달 대비 증감: ${diffs.map((d, i) => `${MONTHS[i + 1]} ${d > 0 ? "+" : ""}${d}명`).join(", ")}`}>
          <line x1={20} x2={330} y1={85} y2={85} stroke="var(--ink-muted)" />
          {diffs.map((d, i) => (
            <g key={i}>
              <rect x={30 + i * 60} y={d >= 0 ? 85 - d * 3 : 85} width={40} height={Math.abs(d) * 3} rx={3} fill={d >= 0 ? "var(--c1)" : "var(--c2)"} data-div={d >= 0 ? "up" : "down"} />
              <text x={50 + i * 60} y={d >= 0 ? 85 - d * 3 - 4 : 85 + Math.abs(d) * 3 + 12} textAnchor="middle" fontSize={11} fill="var(--ink)">
                {d > 0 ? "+" : ""}
                {d}
              </text>
              <text x={50 + i * 60} y={165} textAnchor="middle" fontSize={11} fill="var(--ink-muted)">
                {MONTHS[i + 1]}
              </text>
            </g>
          ))}
        </ChartSvg>
      )}
      <Status>
        {kind === "cat" && "범주형: 순서 없는 범주(채널)를 서로 다른 색으로. 색이 많을수록 구별이 어려워요."}
        {kind === "seq" && "순차형: 순서가 있는 값을 한 색의 밝기 단계로 — 값이 클수록 바탕과 차이가 커져요(밝은 바탕에선 진하게, 어두운 바탕에선 밝게)."}
        {kind === "div" && "발산형: 가운데(0) 기준으로 양쪽을 다른 색으로 — 늘면 파랑, 줄면 주황."}
        {kind === "focus" && "강조: 보일 계열 하나만 색, 나머지는 회색으로(GSS 'focus chart')."}
      </Status>
    </ChartFrame>
  );
}

/* ───────── 차트 대체 설명 ───────── */

const ALT_SHORT = "채널별 월 가입자 막대 차트. 6월까지 웹과 앱은 늘고 매장은 제자리예요.";
const ALT_LONG = "1월부터 6월까지 웹은 120명에서 180명, 앱은 80명에서 165명으로 늘었고, 매장은 55~70명 사이에 머물렀어요. 6월에는 앱이 웹과 거의 같아졌어요.";

export function ChartTextAlternative() {
  const [short, setShort] = useState(true);
  const [long, setLong] = useState(true);
  const [table, setTable] = useState(false);
  const id = useId();
  const read = [short ? `그림, ${ALT_SHORT}` : "그림 (이름 없음)", long ? `설명: ${ALT_LONG}` : null, table ? "표, 4열 7행 — 줄마다 읽을 수 있음" : null].filter(Boolean);
  return (
    <div className="mx-auto max-w-xl space-y-3 rounded-xl bg-surface p-4 [--c1:#0066cc] [--c2:#c2410c] [--c3:#0f766e] dark:[--c1:#5aa2ff] dark:[--c2:#fb923c] dark:[--c3:#2dd4bf]">
      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <Check label="짧은 설명 (그림 이름)" checked={short} onChange={setShort} />
        <Check label="긴 설명 (글)" checked={long} onChange={setLong} />
        <Check label="데이터 표" checked={table} onChange={setTable} />
      </div>
      <figure>
        <figcaption className="text-base font-bold">채널별 월 가입자</figcaption>
        <ChartSvg viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" role="img" aria-label={short ? ALT_SHORT : undefined} aria-describedby={long ? `${id}-long` : undefined} data-alt-chart>
          {SIGNUPS.map((s, si) =>
            s.values.map((v, ci) => (
              <rect key={`${si}-${ci}`} x={M.l + (PW / 6) * ci + 6 + si * 14} y={M.t + PH - ((v ?? 0) / 200) * PH} width={12} height={((v ?? 0) / 200) * PH} rx={2} fill={seriesColor(si)} />
            )),
          )}
          <line x1={M.l} x2={M.l + PW} y1={M.t + PH} y2={M.t + PH} stroke="var(--ink-muted)" />
        </ChartSvg>
        {long && (
          <p id={`${id}-long`} className="mt-2 text-sm">
            {ALT_LONG}
          </p>
        )}
      </figure>
      {table && (
        <table className="w-full text-left text-sm tabular-nums">
          <caption className="sr-only">채널별 월 가입자 — 데이터 표</caption>
          <thead>
            <tr>
              {seriesTable(SIGNUPS).head.map((h) => (
                <th key={h} scope="col" className="border-b border-line px-2 py-1">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {seriesTable(SIGNUPS).rows.map((r) => (
              <tr key={String(r[0])}>
                {r.map((c, i) => (i ? <td key={i} className="border-b border-line px-2 py-1">{c}</td> : <th key={i} scope="row" className="border-b border-line px-2 py-1">{c}</th>))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div aria-hidden="true" data-readout className="rounded-lg border border-dashed border-line p-3 text-sm">
        <p className="font-bold text-ink-muted">화면 낭독기가 읽는 것 (흉내)</p>
        <ol className="mt-1 list-decimal space-y-0.5 pl-5">
          {read.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </div>
      <Status>{!short ? "이름 없는 그림이에요 — 무엇을 보여 주는지 알 수 없어요." : !long && !table ? "짧은 설명만 있으면 핵심은 알지만 값은 알 수 없어요(W3C: 복잡한 그림은 두 부분 설명)." : "짧은 설명 + 긴 설명이나 데이터 표로 차트의 내용을 글로도 전해요."}</Status>
    </div>
  );
}

/* ───────── 확대·이동(브러시) ───────── */

const YEAR = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
const YEAR_DATA: Series[] = [
  { name: "웹", values: [120, 135, 150, 142, 168, 180, 175, 190, 205, 198, 220, 240] },
  { name: "앱", values: [80, 96, 110, 128, 140, 165, 172, 186, 200, 214, 230, 262] },
];

export function ChartZoom() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(11);
  const labels = YEAR.slice(from, to + 1);
  const series = YEAR_DATA.map((s) => ({ ...s, values: s.values.slice(from, to + 1) }));
  return (
    <ChartFrame
      title="채널별 월 가입자 — 1년"
      subtitle={`${YEAR[from]}~${YEAR[to]} 보는 중`}
      table={{ head: ["월", ...YEAR_DATA.map((s) => s.name)], rows: YEAR.map((m, i) => [m, ...YEAR_DATA.map((s) => s.values[i] ?? 0)]) }}
      hint="아래 두 손잡이(범위)로 볼 구간을 정해요. 키보드는 ←/→."
    >
      <XY kind="line" series={series} labels={labels} yMax={280} label={`채널별 월 가입자 선 차트, ${YEAR[from]}~${YEAR[to]}`} />
      <div className="relative mt-2 h-10 rounded-lg bg-plate" aria-hidden="true">
        <ChartSvg viewBox="0 0 120 20" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {YEAR_DATA.map((s, si) => (
            <polyline key={si} points={(s.values as number[]).map((v, i) => `${(i / 11) * 120},${20 - (v / 280) * 20}`).join(" ")} fill="none" stroke={seriesColor(si)} strokeWidth={0.8} />
          ))}
        </ChartSvg>
        <div data-window className="absolute inset-y-0 rounded-md border-2 border-accent bg-accent/10" style={{ left: `${(from / 11) * 100}%`, width: `${((to - from) / 11) * 100}%` }} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-bold text-ink-muted">
          시작 {YEAR[from]}
          <input type="range" min={0} max={10} value={from} onChange={(e) => setFrom(Math.min(Number(e.target.value), to - 1))} className="mt-1 block w-full accent-accent" />
        </label>
        <label className="text-sm font-bold text-ink-muted">
          끝 {YEAR[to]}
          <input type="range" min={1} max={11} value={to} onChange={(e) => setTo(Math.max(Number(e.target.value), from + 1))} className="mt-1 block w-full accent-accent" />
        </label>
      </div>
      <button type="button" onClick={() => (setFrom(0), setTo(11))} className="h-9 rounded-lg border border-line px-3 text-sm font-semibold">
        전체 보기
      </button>
      <Status>
        {to - from + 1}개월 보는 중. 아래 작은 전체 그림(브러시)에서 지금 어디를 확대했는지 보여요.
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

export function ErrorBars() {
  const [mode, setMode] = useState<"bars" | "none" | "band">("bars");
  const y = (v: number) => M.t + PH - (v / 100) * PH;
  const band = PW / 3;
  const trend = [70, 72, 71, 74, 76, 78];
  const tErr = [5, 5, 4, 4, 3, 3];
  return (
    <ChartFrame
      title={mode === "band" ? "앱 만족도 추이 (추정)" : "채널별 만족도 (표본 조사 추정)"}
      subtitle="100점 만점 · 95% 신뢰 구간"
      table={mode === "band" ? { head: ["월", "추정", "아래", "위"], rows: MONTHS.map((m, i) => [m, trend[i], trend[i] - tErr[i], trend[i] + tErr[i]]) } : { head: ["채널", "추정", "아래", "위"], rows: SAT.map((s) => [s.name, s.v, s.v - s.e, s.v + s.e]) }}
      controls={<Seg legend="불확실성" options={[["bars", "오차 막대"], ["none", "없음"], ["band", "신뢰 띠(선)"]]} value={mode} onChange={setMode} />}
    >
      {mode !== "band" ? (
        <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label="채널별 만족도 점 차트">
          <g aria-hidden="true" fontSize={11} fill="var(--ink-muted)">
            {[0, 25, 50, 75, 100].map((t) => (
              <g key={t}>
                <line x1={M.l} x2={M.l + PW} y1={y(t)} y2={y(t)} stroke="var(--line)" />
                <text x={M.l - 6} y={y(t) + 3} textAnchor="end">
                  {t}
                </text>
              </g>
            ))}
            {SAT.map((s, i) => (
              <text key={s.name} x={M.l + band * (i + 0.5)} y={M.t + PH + 14} textAnchor="middle">
                {s.name}
              </text>
            ))}
          </g>
          {SAT.map((s, i) => {
            const c = M.l + band * (i + 0.5);
            return (
              <g key={s.name} role="img" aria-label={`${s.name} 만족도 ${s.v}점${mode === "bars" ? `, 95% 신뢰 구간 ${s.v - s.e}~${s.v + s.e}점` : ""}`}>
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
          series={[{ name: "앱", values: trend }]}
          yMax={100}
          label="앱 만족도 추이 선 차트, 신뢰 띠"
          overlay={({ x, y: yy }) => <path data-band d={`M${trend.map((v, i) => `${x(i)} ${yy(v + tErr[i])}`).join(" L")} L${[...trend].map((v, i) => `${x(i)} ${yy(v - tErr[i])}`).reverse().join(" L")} Z`} fill="var(--c1)" opacity={0.18} aria-hidden="true" />}
        />
      )}
      <Status>
        {mode === "bars" && "오차 막대: 점(추정값) 위아래로 실제 값이 있을 법한 범위. 매장은 표본이 적어 범위가 넓어요 — 웹·앱·매장 차이가 범위 안이면 확실한 차이라 말하기 어려워요."}
        {mode === "none" && "범위를 빼면 앱이 확실히 높아 보이지만, 추정값만 보여 준 거예요."}
        {mode === "band" && "신뢰 띠: 선 둘레를 음영으로 칠해 범위를 보여요(ONS가 쓰는 방식)."}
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

function Spark({ values, axes, bars, marks, label }: { values: number[]; axes: boolean; bars: boolean; marks: boolean; label: string }) {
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
            1주
          </text>
          <text x={w} y={44} textAnchor="end">
            12주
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

export function Sparkline() {
  const [axes, setAxes] = useState(false);
  const [bars, setBars] = useState(false);
  const [marks, setMarks] = useState(true);
  return (
    <ChartFrame
      title="이번 분기 지표"
      subtitle="최근 12주"
      table={{ head: ["지표", ...Array.from({ length: 12 }, (_, i) => `${i + 1}주`)], rows: KPIS.map((k) => [k.name, ...k.values]) }}
      controls={
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Check label="축 보기" checked={axes} onChange={setAxes} />
          <Check label="막대 모양" checked={bars} onChange={setBars} />
          <Check label="최고·최저 점" checked={marks} onChange={setMarks} />
        </div>
      }
    >
      <ul className="divide-y divide-line">
        {KPIS.map((k) => {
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
              <Spark values={k.values} axes={axes} bars={bars} marks={marks} label={`${k.name} 최근 12주 추세: ${fmt(first)}${k.unit}에서 ${fmt(last)}${k.unit}, 최고 ${fmt(Math.max(...k.values))}·최저 ${fmt(Math.min(...k.values))}`} />
            </li>
          );
        })}
      </ul>
      <Status>{axes ? "축을 붙이면 자리를 차지하고 숫자가 너무 작아져요 — 스파크라인은 보통 축 없이 흐름(모양)만 보여요(패턴플라이)." : "글자 크기의 작은 차트: 정확한 값보다 '오르는지 내리는지'를 숫자 옆에서 바로 보여요. 여러 개를 세로로 쌓으면 비교하기 쉬워요(CDC)."}</Status>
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
const REGION_COLORS = ["var(--c1)", "var(--c2)", "var(--c3)", "#8b5cf6"];

export function SmallMultiples() {
  const [view, setView] = useState<"one" | "multi">("multi");
  const [shared, setShared] = useState(true);
  return (
    <ChartFrame
      title="지역별 월 가입자"
      subtitle="2026년 1~6월 · 단위 명"
      table={{ head: ["월", ...REGIONS.map((r) => r.name)], rows: MONTHS.map((m, i) => [m, ...REGIONS.map((r) => r.values[i] ?? 0)]) }}
      controls={
        <>
          <Seg legend="보기" options={[["one", "한 차트"], ["multi", "작은 배수"]]} value={view} onChange={setView} />
          {view === "multi" && <Check label="모든 칸 같은 세로축" checked={shared} onChange={setShared} />}
        </>
      }
    >
      {view === "one" ? (
        <XY kind="line" series={REGIONS} colors={REGION_COLORS} label="지역별 월 가입자 선 차트, 네 지역을 한 차트에" />
      ) : (
        <ul data-panels className="grid gap-3 sm:grid-cols-2">
          {REGIONS.map((r, i) => (
            <li key={r.name} className="min-w-0">
              <p className="text-sm font-bold">{r.name}</p>
              <XY kind="line" series={[r]} colors={[REGION_COLORS[i]]} yMax={shared ? 420 : undefined} grid={2} markers={false} tooltip="none" legend={false} label={`${r.name} 월 가입자 작은 선 차트${shared ? ", 모든 칸 같은 세로축 0~420" : ", 칸마다 다른 세로축"}`} />
            </li>
          ))}
        </ul>
      )}
      <Status>{view === "one" ? "네 선이 한 차트에 겹쳐 작은 지역은 바닥에 눌려요." : shared ? "같은 차트를 지역마다 나눠 같은 축으로 — 크기와 모양을 칸끼리 바로 비교해요." : "칸마다 축이 다르면 광주가 서울만큼 커 보여요 — 비교하려면 같은 축(ONS·EU 데이터 시각화 안내)."}</Status>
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
const REVENUE = 500;

export function WaterfallChart() {
  const [colors, setColors] = useState(true);
  const [connectors, setConnectors] = useState(true);
  const { bars, end } = waterfall(REVENUE, PNL);
  const all = [{ name: "매출", from: 0, to: REVENUE, delta: REVENUE, total: true }, ...bars.map((b) => ({ ...b, total: false })), { name: "영업이익", from: 0, to: end, delta: end, total: true }];
  const r = useRoving(all.length);
  const band = PW / all.length;
  const y = (v: number) => M.t + PH - (v / 500) * PH;
  const fill = (b: (typeof all)[number]) => (!colors ? "var(--c1)" : b.total ? "var(--ink-muted)" : b.delta >= 0 ? "var(--c1)" : "var(--c2)");
  const sel = all[r.sel];
  return (
    <ChartFrame
      title="이번 달 매출에서 영업이익까지"
      subtitle="단위 백만 원"
      table={{ head: ["항목", "증감", "누계"], rows: all.map((b) => [b.name, b.total ? "—" : b.delta, b.to]) }}
      hint="막대에 Tab, ←/→로 옮겨요."
      controls={
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <Check label="늘어남·줄어듦·합계 색 구분" checked={colors} onChange={setColors} />
          <Check label="연결선" checked={connectors} onChange={setConnectors} />
        </div>
      }
    >
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label="매출에서 영업이익까지 워터폴 차트" onKeyDown={r.onKeyDown}>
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
              {b.name}
            </text>
          ))}
        </g>
        {all.map((b, i) => {
          const top = Math.max(b.from, b.to);
          const bottom = Math.min(b.from, b.to);
          const x = M.l + band * i + band * 0.15;
          return (
            <g key={b.name}>
              <rect x={x} y={y(top)} width={band * 0.7} height={y(bottom) - y(top)} rx={2} fill={fill(b)} stroke={r.sel === i ? "var(--ink)" : "none"} strokeWidth={2} aria-label={b.total ? `${b.name} ${b.to}백만 원` : `${b.name} ${b.delta > 0 ? "+" : ""}${b.delta}백만 원, 누계 ${b.to}`} {...r.item(i)} className="cursor-pointer outline-none" />
              {connectors && i < all.length - 1 && <line data-connector x1={x + band * 0.7} x2={x + band} y1={y(b.to)} y2={y(b.to)} stroke="var(--ink-muted)" strokeDasharray="2 2" aria-hidden="true" />}
            </g>
          );
        })}
      </ChartSvg>
      <p aria-hidden="true" className="text-sm font-semibold">
        {sel.name}: {sel.total ? `${sel.to}백만 원` : `${sel.delta > 0 ? "+" : ""}${sel.delta} → 누계 ${sel.to}`}
      </p>
      <Status>처음(매출)과 끝(영업이익)은 0에서 시작하는 막대, 가운데는 앞 막대 끝에서 늘고 줄어든 만큼만 떠 있어요.{colors ? "" : " 색을 하나로 하면 늘어난 것과 줄어든 것이 구별되지 않아요."}</Status>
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
const FLOWS = [
  [200, 200, 100],
  [60, 120, 120],
  [40, 60, 100],
];

export function SankeyDiagram() {
  const [values, setValues] = useState(true);
  const links = FLOWS.flatMap((row, s) => row.map((v, t) => ({ s, t, v })));
  const r = useRoving(links.length);
  const scale = 0.17; // 1명 = 0.17px
  const gap = 12;
  const srcY: number[] = [];
  const dstY: number[] = [];
  SOURCES.reduce((acc, s, i) => ((srcY[i] = acc), acc + s.v * scale + gap), 10);
  const dstTotals = RESULTS.map((_, t) => FLOWS.reduce((a, row) => a + row[t], 0));
  dstTotals.reduce((acc, v, i) => ((dstY[i] = acc), acc + v * scale + gap), 10);
  // 노드 안에서 링크가 차지하는 자리(위에서부터 차례로)
  const sOff = SOURCES.map(() => 0);
  const tOff = RESULTS.map(() => 0);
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
      title="방문 경로에서 결과까지"
      subtitle="이번 달 방문 1,000명"
      table={{ head: ["경로", ...RESULTS], rows: SOURCES.map((s, i) => [s.name, ...FLOWS[i]]) }}
      hint="흐름에 Tab, ←/→로 다른 흐름을 골라요."
      controls={<Check label="노드에 값 표시" checked={values} onChange={setValues} />}
    >
      <ChartSvg viewBox="0 0 340 210" className="w-full" role="group" aria-label="방문 경로에서 결과까지 생키 다이어그램" onKeyDown={r.onKeyDown}>
        {paths.map((p, i) => (
          <path
            key={i}
            d={`M70 ${p.y0} C130 ${p.y0} 130 ${p.y1} 190 ${p.y1}`}
            fill="none"
            stroke={seriesColor(p.s)}
            strokeWidth={Math.max(1, p.h)}
            strokeOpacity={r.sel === i ? 0.75 : 0.28}
            aria-label={`${SOURCES[p.s].name} → ${RESULTS[p.t]}: ${p.v}명`}
            {...r.item(i)}
            className="cursor-pointer outline-none"
          />
        ))}
        <g aria-hidden="true" fontSize={11}>
          {SOURCES.map((s, i) => (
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
          {RESULTS.map((t, i) => (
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
        {SOURCES[sel.s].name} → {RESULTS[sel.t]}: {sel.v}명
      </p>
      <Status>띠 두께가 사람 수예요. 검색으로 온 사람이 가장 많이 가입했고, SNS는 절반이 바로 떠났어요.</Status>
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

export function DrillDown() {
  const [q, setQ] = useState<number | null>(null);
  const head = useRef<HTMLParagraphElement>(null);
  const rows = q == null ? QUARTERS.map((x) => [x.name, x.months.reduce((a, m) => a + m[1], 0)] as const) : QUARTERS[q].months;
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
      title="올해 가입자"
      subtitle="단위 명"
      table={{ head: [q == null ? "분기" : "월", "가입자(명)"], rows: rows.map((x) => [x[0], x[1]]) }}
      hint={q == null ? "막대를 누르거나 Enter로 그 분기의 달별로 파고들어요." : "‘올해’로 돌아가 위 단계로 올라가요."}
    >
      <nav aria-label="파고든 경로" className="text-sm">
        <ol className="flex gap-1">
          <li>
            {q == null ? (
              <span aria-current="page" className="font-bold">
                올해
              </span>
            ) : (
              <button type="button" onClick={() => go(null)} className="font-semibold text-accent underline-offset-4 hover:underline">
                올해
              </button>
            )}
          </li>
          {q != null && (
            <li aria-current="page" className="font-bold">
              <span aria-hidden="true">› </span>
              {QUARTERS[q].name}
            </li>
          )}
        </ol>
      </nav>
      <p ref={head} tabIndex={-1} className="text-sm font-semibold outline-none">
        {q == null ? "분기별 합계" : `${QUARTERS[q].name} 달별`}
      </p>
      <ChartSvg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-visible" role="group" aria-label={q == null ? "분기별 가입자 막대 차트" : `${QUARTERS[q].name} 달별 가입자 막대 차트`} onKeyDown={onKey}>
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
            aria-label={`${x[0]} ${fmt(x[1])}명${q == null ? " — 달별로 보기" : ""}`}
            onClick={() => (q == null ? go(i) : r.setSel(i))}
            className="cursor-pointer outline-none"
          />
        ))}
      </ChartSvg>
      <Status>{q == null ? "가장 높은 단계(분기)에서 시작해요. 막대를 고르면 아래 단계(달)로 내려가요." : `${QUARTERS[q].name}의 달별 값이에요. 경로의 ‘올해’로 위 단계로 돌아가요.`}</Status>
    </ChartFrame>
  );
}
