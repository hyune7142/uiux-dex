"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Range } from "./Color";
import { Live, Pick, Pills } from "./ux";
import { panel } from "./ui";

// T-13 묶음 3: 타이포그래피 1. 값을 바꾸면 글자가 바로 바뀌고, 지금 값과 출처별 기준을 글(role=status)로도 알린다.
// 글자는 사이트 글꼴(Pretendard 가변 글꼴, 굵기 축 45~930)을 그대로 쓴다.

const note = "mt-2 text-xs text-ink-muted";
const code = "mt-2 block overflow-x-auto rounded-lg bg-plate px-3 py-2 font-mono text-xs whitespace-pre text-ink";
const stage = "rounded-xl bg-canvas p-4 text-ink";
const PARA = "좋은 글은 눈이 다음 줄을 쉽게 찾게 해 줘요. 줄과 줄 사이가 너무 좁으면 글이 빽빽해 보이고, 너무 넓으면 줄들이 따로 떠 있는 것처럼 보여요. 화면 글자는 크기와 줄 길이에 맞춰 간격을 고릅니다.";
const PARA_EN = "Good text makes it easy for the eye to find the next line. If the lines are too close together the text looks crammed, and if they're too far apart each line seems to float on its own. On screen, line height is chosen to suit the font size and line length.";

/** 기준 크기에 비율을 거듭 곱해 단계를 만든다(모듈러 스케일) — 위로 up개, 아래로 down개, 소수 첫째 자리 반올림 */
export function modularScale(base: number, ratio: number, up: number, down: number) {
  const r = (n: number) => Math.round(n * 10) / 10;
  return [...Array.from({ length: down }, (_, i) => r(base / ratio ** (down - i))), base, ...Array.from({ length: up }, (_, i) => r(base * ratio ** (i + 1)))];
}

/* ───────── 타입 스케일: 비율을 고르면 단계를 다시 계산 ───────── */

const RATIOS = [
  { value: 1.125, label: "1.125" },
  { value: 1.25, label: "1.25" },
  { value: 1.333, label: "1.333" },
  { value: 1.5, label: "1.5" },
  { value: 1.618, label: "1.618 (황금비)" },
];
const RATIOS_EN = RATIOS.map((o) => (o.value === 1.618 ? { ...o, label: "1.618 (golden ratio)" } : o));
const SCALE_TEXT = {
  ko: {
    steps: ["캡션", "본문", "소제목", "제목 3", "제목 2", "제목 1"],
    ratio: "비율",
    base: "기준(본문) 크기",
    big: "단계 차이가 커서 제목이 확 튀어요.",
    small: "단계 차이가 작아 제목과 본문이 비슷해 보여요.",
    even: "단계가 고르게 커져요.",
    note: "A List Apart: 모듈러 스케일은 기준 수에 비율을 곱하고 나눠 만든다. 카본은 식 하나로, 머티리얼 3·GOV.UK는 단계표로 정한다.",
  },
  en: {
    steps: ["Caption", "Body", "Subtitle", "Heading 3", "Heading 2", "Heading 1"],
    ratio: "Ratio",
    base: "Base (body) size",
    big: "The steps are far apart, so headings really pop.",
    small: "The steps are close, so headings and body text look alike.",
    even: "The steps grow evenly.",
    note: "A List Apart: a modular scale is built by multiplying and dividing a base number by a ratio. Carbon sets it with a single formula; Material 3 and GOV.UK with a table of steps.",
  },
};

export function TypeScale({ locale = "ko" }: { locale?: Locale }) {
  const x = SCALE_TEXT[locale];
  const [ratio, setRatio] = useState(1.25);
  const [base, setBase] = useState(16);
  const steps = modularScale(base, ratio, 4, 1);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} max-h-72 space-y-1 overflow-hidden`}>
        {[...steps].reverse().map((px, i) => (
          <p key={i} className="truncate leading-tight font-bold" style={{ fontSize: px, fontWeight: px <= base ? 400 : 700 }}>
            {x.steps[steps.length - 1 - i]} <span className="text-xs font-semibold text-ink-muted tabular-nums">{px}px</span>
          </p>
        ))}
      </div>
      <div className="mt-3 space-y-1">
        <Pick label={x.ratio} value={ratio} options={locale === "en" ? RATIOS_EN : RATIOS} onChange={setRatio} />
        <Range label={x.base} value={base} min={14} max={20} unit="px" onChange={setBase} />
      </div>
      <Live className="mt-1">
        {locale === "en" ? (
          <>
            Ratio {ratio}: {steps.join(" · ")}px — {ratio >= 1.5 ? x.big : ratio <= 1.125 ? x.small : x.even}
          </>
        ) : (
          <>
            비율 {ratio}: {steps.join(" · ")}px — {ratio >= 1.5 ? x.big : ratio <= 1.125 ? x.small : x.even}
          </>
        )}
      </Live>
      <code className={code}>{steps.map((px, i) => `--step-${i - 1}: ${+(px / 16).toFixed(3)}rem;`).join("\n")}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 텍스트 스타일: 묶음 없이 vs 다섯 스타일로 ───────── */

const STYLES = {
  styled: [
    { k: "display", t: "봄 소식", c: "text-[32px] leading-[1.2] font-bold" },
    { k: "title", t: "벚꽃 개화 지도가 나왔어요", c: "text-[20px] leading-[1.3] font-semibold" },
    { k: "body", t: "올해는 평년보다 사흘 빨리 핀다고 해요. 지역별 예상 날짜를 확인하세요.", c: "text-[16px] leading-[1.5] font-normal" },
    { k: "label", t: "지도 보기", c: "text-[14px] leading-[1.4] font-medium" },
    { k: "caption", t: "3월 2일 업데이트", c: "text-[12px] leading-[1.4] font-normal text-ink-muted" },
  ],
  adhoc: [
    { k: "29px/700", t: "봄 소식", c: "text-[29px] leading-[1] font-extrabold" },
    { k: "21px/500", t: "벚꽃 개화 지도가 나왔어요", c: "text-[21px] leading-[1.1] font-medium" },
    { k: "15px/400", t: "올해는 평년보다 사흘 빨리 핀다고 해요. 지역별 예상 날짜를 확인하세요.", c: "text-[15px] leading-[1.25] font-normal" },
    { k: "15px/600", t: "지도 보기", c: "text-[15px] leading-[1.2] font-semibold" },
    { k: "13px/300", t: "3월 2일 업데이트", c: "text-[13px] leading-[1.6] font-light text-ink-muted" },
  ],
};
const STYLE_SAMPLE_EN = ["Spring news", "The cherry blossom map is out", "This year they'll bloom three days earlier than usual. Check the expected dates for your area.", "View map", "Updated Mar 2"];
const STYLE_TEXT = {
  ko: {
    legend: "글자를 정하는 법",
    styled: "텍스트 스타일 5개",
    adhoc: "그때그때 크기·굵기",
    liveStyled: "display·title·body·label·caption — 쓰임 이름 하나에 크기·굵기·행간이 묶여 있어 다른 화면에서도 같은 모양이 나와요.",
    liveAdhoc: "크기·굵기·행간을 요소마다 따로 골라 비슷하지만 조금씩 다른 값이 생겼어요 — 화면이 늘수록 더 어긋나요.",
    note: "애플 HIG: 텍스트 스타일은 굵기·크기·행간의 조합. 머티리얼 3: display·headline·title·label·body 다섯 역할 × 세 크기.",
  },
  en: {
    legend: "How text is set",
    styled: "5 text styles",
    adhoc: "Ad-hoc size and weight",
    liveStyled: "display · title · body · label · caption — each usage name bundles size, weight and line height, so text looks the same on other screens too.",
    liveAdhoc: "Size, weight and line height were picked separately for each element, so you get values that are similar but slightly off — and they drift further as screens multiply.",
    note: "Apple HIG: a text style is a combination of weight, size and leading. Material 3: five roles (display, headline, title, label, body) × three sizes.",
  },
};

export function TextStyle({ locale = "ko" }: { locale?: Locale }) {
  const x = STYLE_TEXT[locale];
  const [mode, setMode] = useState<"styled" | "adhoc">("styled");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-2`}>
        {STYLES[mode].map((s, i) => (
          <div key={s.k} className="flex items-baseline gap-2">
            <span className="w-16 shrink-0 font-mono text-[11px] font-semibold text-ink-muted">{s.k}</span>
            <span className={s.c}>{locale === "en" ? STYLE_SAMPLE_EN[i] : s.t}</span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={mode} options={[{ value: "styled", label: x.styled }, { value: "adhoc", label: x.adhoc }]} onChange={setMode} />
      </div>
      <Live className="mt-2">
        {mode === "styled" ? x.liveStyled : x.liveAdhoc}
      </Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 행간 ───────── */

const LH_TEXT = {
  ko: {
    tight: "너무 빽빽해요 — Butterick 120~145%보다 좁아요.",
    inRange: (pct: number) => `Butterick 범위(120~145%) 안이에요(${pct}%). 단 MDN은 본문 최소 1.5를 권해요.`,
    good: `본문에 알맞은 편이에요 — 머티리얼 3 본문 약 1.5, MDN 최소 1.5, USWDS 긴 글 1.62.`,
    loose: "줄들이 따로 떠 보여요 — 짧은 인용(web.dev 45ch에 2)이 아니면 넓어요.",
    label: "행간 (line-height)",
    code: (lh: number) => `line-height: ${lh};  /* 단위 없이 = 글자 크기 × ${lh} */`,
    note: "권장 값이 출처마다 달라요: Butterick 120~145%, 머티리얼 3 큰 글자 1.2·본문 약 1.5, MDN 본문 최소 1.5.",
  },
  en: {
    tight: "Too crammed — tighter than Butterick's 120–145%.",
    inRange: (pct: number) => `Within Butterick's range (120–145%) at ${pct}%. But MDN recommends at least 1.5 for body text.`,
    good: "About right for body text — Material 3 body about 1.5, MDN at least 1.5, USWDS long text 1.62.",
    loose: "The lines seem to float apart — too loose unless it's a short quote (web.dev: 2 for 45ch).",
    label: "Line height (line-height)",
    code: (lh: number) => `line-height: ${lh};  /* unitless = font size × ${lh} */`,
    note: "Recommended values differ by source: Butterick 120–145%, Material 3 large text 1.2 and body about 1.5, MDN body at least 1.5.",
  },
};

export function LineHeight({ locale = "ko" }: { locale?: Locale }) {
  const x = LH_TEXT[locale];
  const [lh, setLh] = useState(1.5);
  const pct = Math.round(lh * 100);
  const verdict = lh < 1.2 ? x.tight : lh < 1.5 ? x.inRange(pct) : lh <= 1.75 ? x.good : x.loose;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p aria-hidden="true" className={`${stage} text-[16px]`} style={{ lineHeight: lh }}>
        {locale === "en" ? PARA_EN : PARA}
      </p>
      <div className="mt-3">
        <Range label={x.label} value={lh} min={1} max={2.4} step={0.05} onChange={(v) => setLh(Math.round(v * 100) / 100)} />
      </div>
      <Live className="mt-1">{verdict}</Live>
      <code className={code}>{x.code(lh)}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 자간 ───────── */

const LS_TEXT = {
  ko: {
    overlap: "글자가 겹치기 시작해요 — MDN: 너무 큰 음수는 단어를 알아보기 어렵게 해요.",
    wide: "글자 사이에 다른 글자가 들어갈 만큼 벌어졌어요 — Butterick: 지나친 거예요.",
    caps: "대문자 라벨에 알맞은 범위(Butterick 0.05~0.12em) — 한글 본문은 벌어져 보여요.",
    normal: "기본 간격(normal)이에요.",
    other: "조금 바꿨어요 — 본문 소문자·한글은 보통 그대로 둬요(Butterick: 소문자엔 보통 안 한다).",
    body: "자간은 모든 글자 사이에 같은 양을 더해요.",
    label: "자간 (letter-spacing)",
  },
  en: {
    overlap: "The letters are starting to overlap — MDN: a large negative value makes words hard to recognize.",
    wide: "The letters are so far apart another letter would fit between them — Butterick: that's too much.",
    caps: "The right range for all-caps labels (Butterick 0.05–0.12em) — the lowercase body text looks spread out.",
    normal: "The default spacing (normal).",
    other: "Slightly changed — lowercase body text is usually left as is (Butterick: usually not for lowercase).",
    body: "Letter spacing adds the same amount between every letter.",
    label: "Letter spacing (letter-spacing)",
  },
};

export function LetterSpacing({ locale = "ko" }: { locale?: Locale }) {
  const x = LS_TEXT[locale];
  const [ls, setLs] = useState(0);
  const caps = ls >= 0.05 && ls <= 0.12;
  const verdict = ls < -0.05 ? x.overlap : ls > 0.2 ? x.wide : caps ? x.caps : ls === 0 ? x.normal : x.other;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-3`} style={{ letterSpacing: `${ls}em` }}>
        <span className="inline-flex h-10 items-center rounded-lg bg-accent px-4 text-sm font-bold text-accent-ink">SIGN UP FREE</span>
        <p className="text-[16px] leading-normal">{x.body}</p>
      </div>
      <div className="mt-3">
        <Range label={x.label} value={ls} min={-0.1} max={0.3} step={0.01} unit="em" onChange={(v) => setLs(Math.round(v * 100) / 100)} />
      </div>
      <Live className="mt-1">{verdict}</Live>
      <code className={code}>{`letter-spacing: ${ls}em;`}</code>
    </div>
  );
}

/* ───────── 커닝: 켜고 끄면 폭이 바뀐다 ───────── */

const KERN_TEXT = {
  ko: {
    on: "normal (켬)",
    off: "none (끔)",
    liveOn: "커닝 켬: 글꼴에 든 짝(WA·AV·To 등)만 좁혀졌어요.",
    liveOff: "커닝 끔: 짝마다 틈이 그대로라 WA·AV 사이가 벌어져 보여요.",
    diff: (d: number, on?: number, off?: number) => ` 같은 글자인데 폭이 ${d}px 차이 나요(켬 ${on}px, 끔 ${off}px).`,
    same: " 이 글꼴·브라우저에서는 폭 차이가 없어요 — 글꼴에 커닝 정보가 있어야 효과가 있어요(MDN).",
    note: "Butterick: 커닝은 특정 짝만, 자간은 모든 짝을 바꾼다. 늘 켜 둔다.",
  },
  en: {
    on: "normal (on)",
    off: "none (off)",
    liveOn: "Kerning on: only the pairs defined in the font (WA, AV, To …) were tightened.",
    liveOff: "Kerning off: each pair keeps its gap, so WA and AV look spread apart.",
    diff: (d: number, on?: number, off?: number) => ` Same letters, but the width differs by ${d}px (on ${on}px, off ${off}px).`,
    same: " No width difference in this font and browser — kerning only works if the font has kerning information (MDN).",
    note: "Butterick: kerning changes specific pairs, letter spacing changes every pair. Always use kerning.",
  },
};

export function Kerning({ locale = "ko" }: { locale?: Locale }) {
  const x = KERN_TEXT[locale];
  const [k, setK] = useState<"normal" | "none">("normal");
  const ref = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState<{ normal?: number; none?: number }>({});
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // 두 값의 폭을 재서 차이를 글로 알린다
    const prev = el.style.fontKerning;
    const m: { normal?: number; none?: number } = {};
    for (const v of ["normal", "none"] as const) {
      el.style.fontKerning = v;
      m[v] = Math.round(el.getBoundingClientRect().width);
    }
    el.style.fontKerning = prev;
    setW(m);
  }, []);
  const diff = w.normal != null && w.none != null ? w.none - w.normal : null;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} flex h-28 items-center justify-center`}>
        <span ref={ref} className="text-[52px] leading-none font-bold" style={{ fontKerning: k }}>
          WAVE Tokyo
        </span>
      </div>
      <div className="mt-3">
        <Pills legend="font-kerning" value={k} options={[{ value: "normal", label: x.on }, { value: "none", label: x.off }]} onChange={setK} />
      </div>
      <Live className="mt-2">
        {k === "normal" ? x.liveOn : x.liveOff}
        {diff != null && diff > 0 ? x.diff(diff, w.normal, w.none) : diff === 0 ? x.same : ""}
      </Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 글꼴 굵기 ───────── */

const WEIGHT_NAMES: [number, string][] = [
  [100, "Thin"],
  [200, "Extra Light"],
  [300, "Light"],
  [400, "Normal"],
  [500, "Medium"],
  [600, "Semi Bold"],
  [700, "Bold"],
  [800, "Extra Bold"],
  [900, "Black"],
];

const FW_TEXT = {
  ko: {
    big: "오늘 할 일 3개",
    small: "작은 안내 글: 마감은 오후 6시예요.",
    label: "굵기 (font-weight)",
    thin: " MDN: 100·200은 저시력인 사람이 읽기 어려울 수 있어요 — 작은 안내 글이 특히 흐려요.",
    light: " 애플 HIG: 작은 글자엔 Light 이하를 피해요.",
    bold: " 카본: SemiBold는 구역 제목에 좋지만 긴 글에는 쓰지 않아요.",
  },
  en: {
    big: "3 tasks today",
    small: "Small note: the deadline is 6 PM.",
    label: "Weight (font-weight)",
    thin: " MDN: 100 and 200 can be hard to read for people with low vision — the small note gets especially faint.",
    light: " Apple HIG: avoid Light and thinner weights for small text.",
    bold: " Carbon: SemiBold works for section headings but isn't used for long text.",
  },
};

export function FontWeight({ locale = "ko" }: { locale?: Locale }) {
  const x = FW_TEXT[locale];
  const [wt, setWt] = useState(400);
  const name = WEIGHT_NAMES.reduce((a, b) => (Math.abs(b[0] - wt) < Math.abs(a[0] - wt) ? b : a))[1];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-2`} style={{ fontWeight: wt }}>
        <p className="text-[28px] leading-tight">{x.big}</p>
        <p className="text-[12px]">{x.small}</p>
      </div>
      <div className="mt-3">
        <Range label={x.label} value={wt} min={100} max={900} step={100} onChange={setWt} />
      </div>
      <Live className="mt-1">
        {wt} = {name}.{wt <= 200 ? x.thin : wt === 300 ? x.light : wt >= 600 ? x.bold : ""}
      </Live>
      <code className={code}>{`font-weight: ${wt};`}</code>
    </div>
  );
}

/* ───────── 줄 길이 ───────── */

const LL_TEXT = {
  ko: {
    short: "짧아서 줄이 자주 바뀌어요 — 여러 단 배치(web.dev 40~50자)보다도 좁아요.",
    ideal: "web.dev(브링허스트) 45~75자 안 — 66자가 이상적이라고 해요.",
    mid: "Butterick 45~90자 안이지만 web.dev 75자는 넘었어요 — 출처마다 위 끝이 달라요.",
    long: "길어서 줄 끝에서 다음 줄 처음을 찾기 어려워요(Butterick).",
    label: "최대 줄 길이 (max-inline-size)",
    clipped: " (지금 화면에서는 상자보다 길어 가로로 밀어야 줄 끝이 보여요.)",
    note: "예문은 영문이에요 — 글자 수 기준(Butterick 45~90, web.dev 45~75, 애틀래시안 영어 60~80)이 라틴 문자 기준이라서요. 체험에서는 줄이 정확히 그 길이가 되도록 폭을 고정했어요. 이 사전의 설명: ch는 ‘0’ 글자 하나의 폭이라, 폭이 좁은 글자가 섞인 영문은 실제 글자 수가 더 많이 들어가요(66ch에 약 80~90자).",
  },
  en: {
    short: "So short the lines break often — narrower even than multi-column layouts (web.dev 40–50 characters).",
    ideal: "Within web.dev's (Bringhurst) 45–75 characters — 66 is regarded as ideal.",
    mid: "Within Butterick's 45–90 characters, but past web.dev's 75 — the upper limit differs by source.",
    long: "So long it's hard to find the start of the next line from the end of this one (Butterick).",
    label: "Max line length (max-inline-size)",
    clipped: " (On this screen the line is wider than the box, so scroll sideways to see its end.)",
    note: "The character-count standards (Butterick 45–90, web.dev 45–75, Atlassian 60–80 for English) are for Latin text. In this demo the width is fixed so each line is exactly that long. This dictionary's note: ch is the width of the ‘0’ character, so English text with narrow letters fits more actual characters (about 80–90 in 66ch).",
  },
};

export function LineLength({ locale = "ko" }: { locale?: Locale }) {
  const x = LL_TEXT[locale];
  const [ch, setCh] = useState(66);
  const box = useRef<HTMLDivElement>(null);
  const para = useRef<HTMLParagraphElement>(null);
  const [clipped, setClipped] = useState(false);
  useLayoutEffect(() => {
    // 글줄이 상자 폭보다 길어 가로로 밀어야 끝이 보이는지
    if (box.current && para.current) setClipped(para.current.offsetWidth > box.current.clientWidth);
  }, [ch]);
  const verdict = ch < 40 ? x.short : ch <= 75 ? x.ideal : ch <= 90 ? x.mid : x.long;
  return (
    <div className={`${panel} mx-auto max-w-3xl`}>
      <div ref={box} data-measure-box className={`${stage} overflow-x-auto`}>
        <p ref={para} aria-hidden="true" className="text-[13px] leading-[1.6]" style={{ inlineSize: `${ch}ch` }}>
          The quick brown fox jumps over the lazy dog while readers follow each line to its end and find the start of the next one. Long lines make that jump harder; very short lines break too often, and the eye keeps jumping back.
        </p>
      </div>
      <div className="mt-3">
        <Range label={x.label} value={ch} min={20} max={110} step={1} unit="ch" onChange={setCh} />
      </div>
      <Live className="mt-1">
        {verdict}
        {clipped ? x.clipped : ""}
      </Live>
      <code className={code}>{`p { max-inline-size: ${ch}ch; }`}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 가변 글꼴: 연속 굵기 vs 정적 두 파일 ───────── */

/** 정확한 굵기가 없을 때 그려지는 굵기 — MDN font-weight 대체 규칙 */
export function fallbackWeight(target: number, available: number[]) {
  const asc = [...available].sort((a, b) => a - b);
  const desc = [...asc].reverse();
  const pick = (...lists: number[][]) => lists.find((l) => l.length)?.[0] ?? target;
  if (available.includes(target)) return target;
  if (target >= 400 && target <= 500)
    return pick(asc.filter((w) => w > target && w <= 500), desc.filter((w) => w < target), asc.filter((w) => w > 500));
  if (target < 400) return pick(desc.filter((w) => w < target), asc.filter((w) => w > target));
  return pick(asc.filter((w) => w > target), desc.filter((w) => w < target));
}

const VF_TEXT = {
  ko: {
    sample: "가변 글꼴 Aa",
    drawn: "그려진 굵기",
    legend: "글꼴 파일",
    variable: "가변 글꼴 1개",
    static: "정적 400·700 두 개",
    range: "고른 굵기 (wght 축)",
    liveVar: (wt: number) => `파일 하나에서 ${wt} 그대로 그려요 — 이 사전의 Pretendard 가변 글꼴은 굵기 축 45~930.`,
    liveStatic: (wt: number, shown: number) => `파일에 400·700만 있어 ${wt}을(를) 골라도 MDN 대체 규칙(500 이하는 아래쪽, 500 초과는 위쪽 먼저)에 따라 ${shown}으로 그려요. 굵기를 늘리려면 파일이 더 필요해요.`,
  },
  en: {
    sample: "Variable Aa",
    drawn: "Rendered weight",
    legend: "Font files",
    variable: "1 variable font",
    static: "2 static files (400, 700)",
    range: "Chosen weight (wght axis)",
    liveVar: (wt: number) => `One file renders ${wt} exactly — this glossary's Pretendard variable font has a weight axis of 45–930.`,
    liveStatic: (wt: number, shown: number) => `The files only have 400 and 700, so even if you pick ${wt}, it renders at ${shown} by MDN's fallback rule (500 and under look lower first, over 500 look higher first). More weights need more files.`,
  },
};

export function VariableFont({ locale = "ko" }: { locale?: Locale }) {
  const t = VF_TEXT[locale];
  const [wt, setWt] = useState(550);
  const [mode, setMode] = useState<"variable" | "static">("variable");
  const shown = mode === "variable" ? wt : fallbackWeight(wt, [400, 700]);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} flex h-32 flex-col justify-center`}>
        <p className="text-[34px] leading-tight transition-[font-weight] duration-150 motion-reduce:transition-none" style={{ fontWeight: shown }}>
          {t.sample}
        </p>
        <p className="mt-1 text-xs font-semibold text-ink-muted tabular-nums">{t.drawn} {shown}</p>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={t.legend} value={mode} options={[{ value: "variable", label: t.variable }, { value: "static", label: t.static }]} onChange={setMode} />
        <Range label={t.range} value={wt} min={50} max={900} step={10} onChange={setWt} />
      </div>
      <Live className="mt-1">
        {mode === "variable" ? t.liveVar(wt) : t.liveStatic(wt, shown)}
      </Live>
      <code className={code}>{mode === "variable" ? `@font-face { font-weight: 45 930; }\nfont-weight: ${wt};` : `/* Regular.woff2 + Bold.woff2 */\nfont-weight: ${wt}; /* → ${shown} */`}</code>
    </div>
  );
}

/* ───────── 광학 크기: 글꼴에 opsz 축이 있어야 ───────── */

const OS_TEXT = {
  ko: {
    legend: "글꼴",
    system: "시스템 글꼴 (system-ui)",
    auto: "auto (켬)",
    none: "none (끔)",
    livePretendard: "Pretendard 가변 글꼴은 굵기 축(wght)만 있어 켜고 꺼도 그대로예요 — 광학 크기는 opsz 축이 있는 글꼴에서만 동작해요(MDN).",
    liveAuto: "애플 기기의 시스템 글꼴(SF)은 동적 광학 크기를 지원해요(애플 HIG) — 작은 글자는 획을 더 두껍게, 큰 글자는 더 섬세하게. 다른 운영체제의 시스템 글꼴은 축이 없을 수 있어요(이 사전의 체험).",
    liveNone: "끔(none): 글꼴이 크기에 맞춰 모양을 바꾸지 않아요 — 차이는 아주 작아 크게 확대해야 보여요.",
    note: "MDN: 광학 크기를 쓰면 작은 글자는 흔히 더 두꺼운 획·큰 세리프로, 큰 글자는 굵고 가는 획의 대비가 더 섬세하게 그려진다.",
  },
  en: {
    legend: "Font",
    system: "System font (system-ui)",
    auto: "auto (on)",
    none: "none (off)",
    livePretendard: "The Pretendard variable font only has a weight axis (wght), so on or off looks the same — optical sizing only works in fonts with an opsz axis (MDN).",
    liveAuto: "The system font on Apple devices (SF) supports dynamic optical sizes (Apple HIG) — thicker strokes for small text, finer detail for large text. System fonts on other operating systems may not have the axis (this glossary's demo).",
    liveNone: "Off (none): the font doesn't adapt its shapes to the size — the difference is tiny, so you need to zoom in a lot to see it.",
    note: "MDN: with optical sizing, small text is often drawn with thicker strokes and larger serifs, and large text with more delicate contrast between thick and thin strokes.",
  },
};

export function OpticalSize({ locale = "ko" }: { locale?: Locale }) {
  const t = OS_TEXT[locale];
  const [font, setFont] = useState<"system" | "pretendard">("system");
  const [opt, setOpt] = useState<"auto" | "none">("auto");
  const family = font === "system" ? "system-ui, sans-serif" : "var(--font-sans)";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} flex items-end gap-4`} style={{ fontFamily: family, fontOpticalSizing: opt }}>
        <span className="text-[12px] leading-none font-semibold">Aa 12px</span>
        <span className="text-[56px] leading-none font-semibold">Aa</span>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={t.legend} value={font} options={[{ value: "system", label: t.system }, { value: "pretendard", label: "Pretendard" }]} onChange={setFont} />
        <Pills legend="font-optical-sizing" value={opt} options={[{ value: "auto", label: t.auto }, { value: "none", label: t.none }]} onChange={setOpt} />
      </div>
      <Live className="mt-2">
        {font === "pretendard"
          ? t.livePretendard
          : opt === "auto"
            ? t.liveAuto
            : t.liveNone}
      </Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}
