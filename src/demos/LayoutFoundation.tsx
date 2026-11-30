"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { Seg } from "./Layouts";
import { Controls, Select } from "./MotionMore";
import { panel, secondaryBtn } from "./ui";

// T-17 레이아웃 기초·배치 조작 UI. 모두 체험 영역 안의 작은 모형이다 — 휴대폰 틀·화면 높이는 흉내이고 그렇다고 밝힌다.
const scrollBox = "overflow-auto rounded-xl border border-line bg-plate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const checkRow = "flex items-center gap-2 text-sm";

function Status({ msg }: { msg: string }) {
  return (
    <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
      {msg}
    </p>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className={checkRow}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-accent" />
      {label}
    </label>
  );
}

/* ───────── 안전 영역 ───────── */

// 흉내 값: 실제 기기 값이 아니라 이 모형의 노치·홈 막대 높이
const NOTCH = 30;
const HOME = 22;

const SAFE_TEXT = {
  ko: {
    toggle: "안전 영역 적용 (env(safe-area-inset-*) 만큼 안쪽 여백)",
    mock1: "흉내: 이 틀은 노치 ",
    mock2: "px·홈 막대 ",
    mock3: "px로 정해 둔 모형이에요. 이 기기의 실제 env(safe-area-inset-bottom) 값은 ",
    zero: " (사각형 화면이면 0 — MDN)",
    end: "이에요.",
    phone: "휴대폰 모형",
    title: "받은 편지함",
    body1: "본문 1",
    body2: "본문 2",
    tabs: ["홈", "검색", "내 정보"],
    on: "제목과 탭 글자가 노치·홈 막대 안쪽에 있어요. 배경색은 여전히 화면 끝까지 칠해져요.",
    off: "제목이 노치에, 탭 글자가 홈 막대에 겹쳐요.",
  },
  en: {
    toggle: "Apply the safe area (inner padding of env(safe-area-inset-*))",
    mock1: "Simulated: this frame is a mock set to a ",
    mock2: "px notch and a ",
    mock3: "px home indicator. This device's actual env(safe-area-inset-bottom) value is ",
    zero: " (0 on a rectangular screen — MDN)",
    end: ".",
    phone: "Phone mock",
    title: "Inbox",
    body1: "Body 1",
    body2: "Body 2",
    tabs: ["Home", "Search", "Me"],
    on: "The title and tab labels sit inside the notch and home indicator. The background still paints to the screen edge.",
    off: "The title overlaps the notch, and the tab labels overlap the home indicator.",
  },
};

export function SafeArea({ locale = "ko" }: { locale?: Locale }) {
  const tx = SAFE_TEXT[locale];
  const [on, setOn] = useState(false);
  const probe = useRef<HTMLDivElement>(null);
  const [real, setReal] = useState<string | null>(null);
  useEffect(() => {
    if (probe.current) setReal(getComputedStyle(probe.current).paddingBottom);
  }, []);
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Check label={tx.toggle} checked={on} onChange={setOn} />
      <p className="text-xs text-ink-muted">
        {tx.mock1}
        {NOTCH}
        {tx.mock2}
        {HOME}
        {tx.mock3}
        <span data-real>{real ?? "…"}</span>
        {real === "0px" && tx.zero}
        {tx.end}
      </p>
      <div ref={probe} aria-hidden="true" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }} className="h-0 overflow-hidden" />
      <div role="group" aria-label={tx.phone} data-phone className="relative mx-auto h-80 w-48 overflow-hidden rounded-[2rem] border-4 border-ink bg-surface">
        <div aria-hidden="true" className="absolute left-1/2 top-0 z-10 h-[22px] w-20 -translate-x-1/2 rounded-b-xl bg-ink" />
        <div aria-hidden="true" className="absolute bottom-2 left-1/2 z-10 h-1 w-16 -translate-x-1/2 rounded-full bg-ink" />
        <div className="flex h-full flex-col">
          <div data-top className="bg-accent-soft px-3 pb-2 text-sm font-bold" style={{ paddingTop: on ? NOTCH + 6 : 6 }}>
            {tx.title}
          </div>
          <div className="flex-1 space-y-1 p-3 text-xs text-ink-muted">
            <p>{tx.body1}</p>
            <p>{tx.body2}</p>
          </div>
          <div data-tabbar className="flex justify-around bg-accent-soft pt-2 text-xs font-semibold" style={{ paddingBottom: on ? HOME + 6 : 6 }}>
            <span>{tx.tabs[0]}</span>
            <span>{tx.tabs[1]}</span>
            <span>{tx.tabs[2]}</span>
          </div>
        </div>
      </div>
      <Status msg={on ? tx.on : tx.off} />
    </div>
  );
}

/* ───────── 폴드 위 ───────── */

const SCALE = 0.3;
const FOLD_TEXT = {
  ko: {
    screens: [
      { value: 560, label: "작은 휴대폰 (보이는 높이 560)" },
      { value: 700, label: "휴대폰 (보이는 높이 700)" },
      { value: 820, label: "노트북 (보이는 높이 820)" },
    ],
    height: "화면 높이 (흉내)",
    big: "히어로 이미지 크게",
    page: "페이지 모형",
    logo: "로고",
    buy: "구매하기",
    fold: "폴드",
    above: (h: number) => `'구매하기' 버튼이 폴드 위에 있어요 — 스크롤 없이 보여요 (높이 ${h}).`,
    below: (h: number) => `'구매하기' 버튼이 폴드 아래로 밀렸어요 — 스크롤해야 보여요 (높이 ${h}).`,
  },
  en: {
    screens: [
      { value: 560, label: "Small phone (visible height 560)" },
      { value: 700, label: "Phone (visible height 700)" },
      { value: 820, label: "Laptop (visible height 820)" },
    ],
    height: "Screen height (simulated)",
    big: "Make the hero image big",
    page: "Page mock-up",
    logo: "Logo",
    buy: "Buy now",
    fold: "Fold",
    above: (h: number) => `The 'Buy now' button is above the fold — visible without scrolling (height ${h}).`,
    below: (h: number) => `The 'Buy now' button was pushed below the fold — you have to scroll to see it (height ${h}).`,
  },
};

export function AboveTheFold({ locale = "ko" }: { locale?: Locale }) {
  const tx = FOLD_TEXT[locale];
  const [h, setH] = useState(700);
  const [big, setBig] = useState(false);
  // 모형 페이지 안 버튼의 아래 끝 위치(px, 원래 크기)
  const heroH = big ? 560 : 360;
  const btnBottom = 64 + heroH + 60;
  const above = btnBottom <= h;
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Controls>
        <Select label={tx.height} value={h} options={tx.screens} onChange={setH} />
      </Controls>
      <Check label={tx.big} checked={big} onChange={setBig} />
      <div role="group" aria-label={tx.page} className="relative mx-auto w-48 overflow-hidden rounded-xl border border-line bg-surface" style={{ height: 1200 * SCALE }}>
        <div className="bg-plate px-2 text-[10px] font-bold" style={{ height: 64 * SCALE }}>
          {tx.logo}
        </div>
        <div className="mx-2 mt-1 rounded bg-accent-soft" style={{ height: heroH * SCALE }} aria-hidden="true" />
        <div data-cta className="mx-2 mt-1 rounded bg-accent text-center text-[10px] font-bold text-accent-ink" style={{ height: 40 * SCALE, lineHeight: `${40 * SCALE}px` }}>
          {tx.buy}
        </div>
        <div className="mx-2 mt-2 space-y-1">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-6 rounded bg-plate" aria-hidden="true" />
          ))}
        </div>
        <div data-fold aria-hidden="true" className="absolute inset-x-0 border-t-2 border-dashed border-accent" style={{ top: h * SCALE }}>
          <span className="absolute right-1 top-0.5 text-[10px] font-bold text-accent">{tx.fold}</span>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 bg-ink/10" style={{ top: h * SCALE }} />
      </div>
      <Status msg={above ? tx.above(h) : tx.below(h)} />
    </div>
  );
}

/* ───────── 양방향 배치(RTL) ───────── */

const RTL_TEXT = {
  ko: {
    ltr: "ltr (왼→오)",
    rtl: "rtl (오→왼)",
    mock: "앱 화면 모형",
    back: "뒤로",
    title: "주문 상세",
    start: "글은 시작 쪽(start)에 맞춰요",
    step: "배송 3단계 중 2단계",
    paid: " 결제 완료 · 사진·로고·체크 표시는 뒤집지 않아요",
    saidRtl: "rtl: 줄이 오른쪽부터 놓이고, 뒤로 가기 화살표·진행 막대 방향·1·2·3 순서가 뒤집혔어요. 숫자 모양·로고·체크 표시는 그대로예요.",
    saidLtr: "ltr: 왼쪽부터 놓여요.",
  },
  en: {
    ltr: "ltr (left→right)",
    rtl: "rtl (right→left)",
    mock: "App screen mock-up",
    back: "Back",
    title: "Order details",
    start: "Text aligns to the start side",
    step: "Step 2 of 3 in delivery",
    paid: " Payment complete · photos, logos, and checkmarks are not mirrored",
    saidRtl: "rtl: rows start from the right, and the back arrow, the progress bar direction, and the 1·2·3 order are mirrored. Digit shapes, the logo, and the checkmark stay as they are.",
    saidLtr: "ltr: things start from the left.",
  },
};

export function RtlLayout({ locale = "ko" }: { locale?: Locale }) {
  const tx = RTL_TEXT[locale];
  const [dir, setDir] = useState<"ltr" | "rtl">("rtl");
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg legend="dir" value={dir} onChange={setDir} options={[["ltr", tx.ltr], ["rtl", tx.rtl]]} />
      <div dir={dir} role="group" aria-label={tx.mock} data-mock className="space-y-3 rounded-xl border border-line bg-surface p-3 text-sm">
        <div className="flex items-center gap-2">
          <span data-back aria-label={tx.back} role="img" className="inline-block text-lg" style={dir === "rtl" ? { transform: "scaleX(-1)" } : undefined}>
            ←
          </span>
          <b className="flex-1 text-start">{tx.title}</b>
          <span data-logo className="rounded bg-plate px-1.5 text-xs font-black">
            LOGO
          </span>
        </div>
        <p className="text-start text-ink-muted">{tx.start}</p>
        <div>
          <div className="flex justify-between text-xs tabular-nums">
            <span>1</span>
            <span>2</span>
            <span>3</span>
          </div>
          <div className="h-2 rounded-full bg-plate">
            <div className="h-2 w-2/3 rounded-full bg-accent" />
          </div>
          <p className="mt-1 text-xs text-ink-muted">{tx.step}</p>
        </div>
        <p className="text-xs">
          <span aria-hidden="true">✓</span>
          {tx.paid}
        </p>
      </div>
      <Status msg={dir === "rtl" ? tx.saidRtl : tx.saidLtr} />
    </div>
  );
}

/* ───────── 가로세로 비율 ───────── */

const RATIO_TEXT = {
  ko: {
    ratios: [
      { value: "16 / 9", label: "16 / 9 (영상)" },
      { value: "4 / 3", label: "4 / 3 (사진)" },
      { value: "1", label: "1 (정사각형)" },
      { value: "3 / 4", label: "3 / 4 (세로)" },
    ],
    width: (w: number) => `폭 ${w}px`,
    cover: "cover (잘라 채움)",
    contain: "contain (다 보임)",
    img: "3:2 원본 그림(예시)",
    said: (w: number, ratio: string, h: number) => `폭 ${w}px × aspect-ratio ${ratio} → 높이 ${h}px. 폭을 바꿔도 비율이 지켜져요.`,
  },
  en: {
    ratios: [
      { value: "16 / 9", label: "16 / 9 (video)" },
      { value: "4 / 3", label: "4 / 3 (photo)" },
      { value: "1", label: "1 (square)" },
      { value: "3 / 4", label: "3 / 4 (portrait)" },
    ],
    width: (w: number) => `Width ${w}px`,
    cover: "cover (crop to fill)",
    contain: "contain (show all)",
    img: "3:2 source image (example)",
    said: (w: number, ratio: string, h: number) => `Width ${w}px × aspect-ratio ${ratio} → height ${h}px. The ratio holds even when you change the width.`,
  },
};

export function AspectRatio({ locale = "ko" }: { locale?: Locale }) {
  const tx = RATIO_TEXT[locale];
  const [ratio, setRatio] = useState("16 / 9");
  const [w, setW] = useState(240);
  const [fit, setFit] = useState<"cover" | "contain">("cover");
  const box = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(0);
  useLayoutEffect(() => {
    if (box.current) setH(Math.round(box.current.getBoundingClientRect().height));
  }, [ratio, w]);
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Controls>
        <Select label="aspect-ratio" value={ratio} options={tx.ratios} onChange={setRatio} />
        <label className="block text-sm font-bold text-ink-muted">
          {tx.width(w)}
          <input type="range" min={120} max={320} step={20} value={w} onChange={(e) => setW(Number(e.target.value))} className="mt-1 block w-40 accent-accent" />
        </label>
      </Controls>
      <Seg legend="object-fit" value={fit} onChange={setFit} options={[["cover", tx.cover], ["contain", tx.contain]]} />
      <div ref={box} data-box style={{ aspectRatio: ratio, width: w }} className="mx-auto overflow-hidden rounded-xl bg-plate">
        {/* 원본은 3:2 그림 — 상자 비율과 다를 때 object-fit이 하는 일을 보인다 */}
        <svg viewBox="0 0 300 200" preserveAspectRatio={fit === "cover" ? "xMidYMid slice" : "xMidYMid meet"} role="img" aria-label={tx.img} className="size-full">
          <rect width="300" height="200" fill="var(--accent-soft)" />
          <circle cx="150" cy="100" r="60" fill="var(--accent)" />
          <rect x="4" y="4" width="292" height="192" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="10 6" />
        </svg>
      </div>
      <Status msg={tx.said(w, ratio, h)} />
    </div>
  );
}

/* ───────── 컨테이너(최대 폭) ───────── */

const WIDTHS = [
  { value: 390, label: "휴대폰 390" },
  { value: 1024, label: "태블릿 1024" },
  { value: 1440, label: "모니터 1440" },
];
const MAXES = [
  { value: 0, label: "없음 (화면 폭 그대로)" },
  { value: 720, label: "720px" },
  { value: 1200, label: "1200px" },
];
const PAD = 16;
const CONTAINER_TEXT = {
  ko: {
    widths: WIDTHS,
    maxes: MAXES,
    screenLabel: "화면 폭 (흉내)",
    maxLabel: "컨테이너 max-width",
    frame: "화면 모형",
    status: (screen: number, inner: number, why: "max" | "narrow" | "none") =>
      `화면 ${screen}px → 내용 폭 ${inner}px${why === "max" ? " (최대 폭에 걸려 가운데에 머물러요)" : why === "narrow" ? " (화면이 좁아 좌우 여백만 빼요)" : " — 넓은 화면에서 한 줄이 끝없이 길어져요"}`,
  },
  en: {
    widths: [
      { value: 390, label: "Phone 390" },
      { value: 1024, label: "Tablet 1024" },
      { value: 1440, label: "Monitor 1440" },
    ],
    maxes: [
      { value: 0, label: "None (full screen width)" },
      { value: 720, label: "720px" },
      { value: 1200, label: "1200px" },
    ],
    screenLabel: "Screen width (simulated)",
    maxLabel: "Container max-width",
    frame: "Screen mock-up",
    status: (screen: number, inner: number, why: "max" | "narrow" | "none") =>
      `Screen ${screen}px → content width ${inner}px${why === "max" ? " (capped at the max width, so it stays centered)" : why === "narrow" ? " (the screen is narrow, so only the side padding is subtracted)" : " — on wide screens a line of text gets endlessly long"}`,
  },
};

export function Container({ locale = "ko" }: { locale?: Locale }) {
  const tx = CONTAINER_TEXT[locale];
  const [screen, setScreen] = useState(1440);
  const [max, setMax] = useState(1200);
  const frame = 300; // 모형 틀 폭(px) — 화면 폭을 이 폭에 줄여 보인다
  const s = frame / screen;
  const inner = Math.min(screen - PAD * 2, max || Infinity);
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Controls>
        <Select label={tx.screenLabel} value={screen} options={tx.widths} onChange={setScreen} />
        <Select label={tx.maxLabel} value={max} options={tx.maxes} onChange={setMax} />
      </Controls>
      <div role="group" aria-label={tx.frame} className="mx-auto rounded-xl border border-line bg-plate py-2" style={{ width: frame }}>
        <div data-inner className="mx-auto space-y-1 rounded bg-surface p-1" style={{ width: inner * s }}>
          <div className="h-2 w-1/3 rounded bg-ink/70" aria-hidden="true" />
          <div className="h-1.5 rounded bg-ink/20" aria-hidden="true" />
          <div className="h-1.5 rounded bg-ink/20" aria-hidden="true" />
          <div className="h-1.5 w-2/3 rounded bg-ink/20" aria-hidden="true" />
        </div>
      </div>
      <Status
        msg={tx.status(screen, inner, max && screen - PAD * 2 > max ? "max" : max ? "narrow" : "none")}
      />
    </div>
  );
}

/* ───────── 스택 ───────── */

const STACK_TEXT = {
  ko: {
    items: ["이름", "이메일", "비밀번호"],
    dir: "방향",
    column: "세로",
    row: "가로",
    how: "간격 넣기",
    gap: "부모 gap (스택)",
    margin: "자식 margin",
    size: "간격",
    hide: "가운데 항목 숨기기",
    saidGap: (gap: number) => `항목 사이에만 ${gap}px — 끝에는 남는 여백이 없고, 항목을 숨겨도 간격이 그대로예요.`,
    saidMargin: (column: boolean, gap: number) => `자식마다 ${column ? "아래" : "끝"} 여백 ${gap}px — 마지막 항목 뒤에도 여백이 남아 점선 틀이 늘어나요.`,
  },
  en: {
    items: ["Name", "Email", "Password"],
    dir: "Direction",
    column: "Vertical",
    row: "Horizontal",
    how: "How to add spacing",
    gap: "Parent gap (stack)",
    margin: "Child margin",
    size: "Spacing",
    hide: "Hide the middle item",
    saidGap: (gap: number) => `${gap}px only between items — no leftover space at the end, and the spacing stays the same when you hide an item.`,
    saidMargin: (column: boolean, gap: number) => `${gap}px of ${column ? "bottom" : "end"} margin on every child — margin is left after the last item too, so the dashed frame grows.`,
  },
};

export function Stack({ locale = "ko" }: { locale?: Locale }) {
  const tx = STACK_TEXT[locale];
  const [dir, setDir] = useState<"column" | "row">("column");
  const [gap, setGap] = useState(16);
  const [how, setHow] = useState<"gap" | "margin">("gap");
  const [hide, setHide] = useState(false);
  const items = tx.items.filter((_, i) => !(hide && i === 1));
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg legend={tx.dir} value={dir} onChange={setDir} options={[["column", tx.column], ["row", tx.row]]} />
      <Seg legend={tx.how} value={how} onChange={setHow} options={[["gap", tx.gap], ["margin", tx.margin]]} />
      <Controls>
        <Select label={tx.size} value={gap} options={[0, 8, 16, 24].map((v) => ({ value: v, label: `${v}px` }))} onChange={setGap} />
        <Check label={tx.hide} checked={hide} onChange={setHide} />
      </Controls>
      <div data-stack className="flex rounded-xl border-2 border-dashed border-accent p-0" style={{ flexDirection: dir, gap: how === "gap" ? gap : 0 }}>
        {items.map((t) => (
          <div
            key={t}
            className="rounded-lg bg-plate px-3 py-2 text-sm font-semibold"
            style={how === "margin" ? (dir === "column" ? { marginBottom: gap } : { marginInlineEnd: gap }) : undefined}
          >
            {t}
          </div>
        ))}
      </div>
      <Status msg={how === "gap" ? tx.saidGap(gap) : tx.saidMargin(dir === "column", gap)} />
    </div>
  );
}

/* ───────── 가상 목록 ───────── */

const TOTAL = 5000;
const ROW = 32;
const VIEW = 224;
const OVERSCAN = 3;

const VIRTUAL_TEXT = {
  ko: {
    said: (total: number, dom: number) => `전체 ${total}줄 중 지금 그린 줄 ${dom}개`,
    row: (n: string) => <>주문 #{n}</>,
    check: "가상화 켜기 (보이는 줄 + 위아래 3줄만 그리기)",
    region: "주문 5000줄 목록",
    drawn: (total: number, b: ReactNode) => (
      <>
        전체 {total}줄 중 지금 그린 줄 {b}개
      </>
    ),
  },
  en: {
    said: (total: number, dom: number) => `${dom} of ${total} rows rendered right now`,
    row: (n: string) => <>Order #{n}</>,
    check: "Turn on virtualization (render only visible rows + 3 above and below)",
    region: "List of 5000 orders",
    drawn: (total: number, b: ReactNode) => (
      <>
        {b} of {total} rows rendered right now
      </>
    ),
  },
};

export function VirtualList({ locale = "ko" }: { locale?: Locale }) {
  const x = VIRTUAL_TEXT[locale];
  const [on, setOn] = useState(true);
  const [top, setTop] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const [dom, setDom] = useState(0);
  const first = on ? Math.max(0, Math.floor(top / ROW) - OVERSCAN) : 0;
  const last = on ? Math.min(TOTAL, Math.ceil((top + VIEW) / ROW) + OVERSCAN) : TOTAL;
  const [said, setSaid] = useState("");
  useLayoutEffect(() => {
    setDom(box.current?.querySelectorAll("li").length ?? 0);
  }, [first, last]);
  useEffect(() => {
    const t = window.setTimeout(() => setSaid(x.said(TOTAL, dom)), 400);
    return () => clearTimeout(t);
  }, [dom, x]);
  const rows = [];
  for (let i = first; i < last; i++)
    rows.push(
      <li key={i} aria-setsize={TOTAL} aria-posinset={i + 1} style={on ? { position: "absolute", top: i * ROW, height: ROW, insetInline: 0 } : { height: ROW }} className="border-b border-line px-3 text-sm leading-8">
        {x.row(String(i + 1).padStart(4, "0"))}
      </li>,
    );
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Check
        label={x.check}
        checked={on}
        onChange={(v) => {
          setOn(v);
          box.current?.scrollTo({ top: 0 });
          setTop(0);
        }}
      />
      <div ref={box} tabIndex={0} role="region" aria-label={x.region} onScroll={(e) => setTop(e.currentTarget.scrollTop)} className={scrollBox} style={{ height: VIEW }}>
        <ul role="list" className="relative" style={on ? { height: TOTAL * ROW } : undefined}>
          {rows}
        </ul>
      </div>
      {/* 숫자는 스크롤마다 바뀌므로 화면에만 보이고, 낭독기에는 스크롤이 멈춘 뒤 한 번만 알린다 */}
      <p className="text-sm" aria-hidden="true">
        {x.drawn(
          TOTAL,
          <b data-dom className="tabular-nums">
            {dom}
          </b>,
        )}
      </p>
      <p role="status" className="sr-only">
        {said}
      </p>
    </div>
  );
}

/* ───────── 피드 ───────── */

const PAGE = 5;
const MAX_POSTS = 30;

const FEED_TEXT = {
  ko: {
    intro: (
      <>
        글에 초점을 두고 Page Down/Page Up으로 글 사이를 옮겨 보세요. 끝에 닿으면 {PAGE}개씩 더 붙어요(흉내, 최대 {MAX_POSTS}).
      </>
    ),
    title: "동네 소식",
    post: (n: number) => <>소식 {n}</>,
    body: "같은 꼴의 글이 이어져요.",
    loading: "불러오는 중…",
    loaded: (b: ReactNode, end: boolean) => (
      <>
        불러온 글 {b}개{end ? " — 끝이에요" : ""}
      </>
    ),
  },
  en: {
    intro: (
      <>
        Focus a post and use Page Down/Page Up to move between posts. When you reach the end, {PAGE} more are added (simulated, up to {MAX_POSTS}).
      </>
    ),
    title: "Neighborhood news",
    post: (n: number) => <>Post {n}</>,
    body: "More posts of the same shape follow.",
    loading: "Loading…",
    loaded: (b: ReactNode, end: boolean) => (
      <>
        Loaded {b} posts{end ? " — that's the end" : ""}
      </>
    ),
  },
};

export function Feed({ locale = "ko" }: { locale?: Locale }) {
  const x = FEED_TEXT[locale];
  const [count, setCount] = useState(PAGE);
  const [busy, setBusy] = useState(false);
  const feed = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const more = () => {
    if (busy || count >= MAX_POSTS) return;
    setBusy(true);
    // 흉내: 서버에서 받아 오는 시간
    timer.current = window.setTimeout(() => {
      setCount((n) => Math.min(MAX_POSTS, n + PAGE));
      setBusy(false);
    }, 400);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "PageDown" && e.key !== "PageUp") return;
    const arts = [...(feed.current?.querySelectorAll<HTMLElement>("article") ?? [])];
    const i = arts.findIndex((a) => a.contains(document.activeElement));
    const next = arts[e.key === "PageDown" ? i + 1 : Math.max(0, i - 1)];
    if (next) {
      e.preventDefault();
      next.focus();
      if (e.key === "PageDown" && i + 2 >= arts.length) more();
    }
  };
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <p className="text-sm text-ink-muted">{x.intro}</p>
      <div className={scrollBox} style={{ height: 260 }} onScroll={(e) => e.currentTarget.scrollTop + e.currentTarget.clientHeight > e.currentTarget.scrollHeight - 40 && more()}>
        <h3 id="feed-title" className="px-3 pt-2 text-sm font-bold">
          {x.title}
        </h3>
        <div ref={feed} role="feed" aria-labelledby="feed-title" aria-busy={busy} onKeyDown={onKey} className="space-y-2 p-2">
          {Array.from({ length: count }, (_, i) => (
            <article key={i} tabIndex={0} aria-labelledby={`post-${i}`} aria-posinset={i + 1} aria-setsize={-1} className="rounded-lg bg-surface p-3 text-sm focus-visible:outline-2 focus-visible:outline-accent">
              <b id={`post-${i}`}>{x.post(i + 1)}</b>
              <p className="text-ink-muted">{x.body}</p>
            </article>
          ))}
        </div>
        {busy && <p className="px-3 pb-2 text-sm text-ink-muted">{x.loading}</p>}
      </div>
      <p role="status" className="text-sm">
        {x.loaded(
          <b data-count className="tabular-nums">
            {count}
          </b>,
          count >= MAX_POSTS,
        )}
      </p>
    </div>
  );
}

/* ───────── 목록 구역 고정 머리 ───────── */

const STICKY_TEXT = {
  ko: {
    groups: [
      ["ㄱ", ["강하늘", "고은비", "김민수", "김서연"]],
      ["ㄴ", ["나영", "남도윤", "노을"]],
      ["ㄷ", ["다은", "도하", "동현", "두리"]],
      ["ㅁ", ["마루", "문지호", "민서"]],
    ] as [string, string[]][],
    check: "묶음 제목 고정 (position: sticky)",
    region: "연락처 목록",
    on: (now: string) => `지금 '${now}' 묶음 — 내리는 동안 이 묶음 제목이 위에 붙어 있다가 다음 제목이 오면 밀려나요.`,
    off: (now: string) => `지금 '${now}' 묶음 — 제목이 줄과 함께 올라가 버려요.`,
  },
  en: {
    groups: [
      ["H", ["Hana Kim", "Hannah Jung", "Henry Oh", "Hyun Seo"]],
      ["J", ["Jiho Moon", "Jun Park", "Junseo Yoo"]],
      ["M", ["Mina Kang", "Minho Choi", "Minsu Kim", "Mira Han"]],
      ["S", ["Sena Lim", "Seoyeon Lee", "Sora Nam"]],
    ] as [string, string[]][],
    check: "Stick the group headers (position: sticky)",
    region: "Contact list",
    on: (now: string) => `Now in group '${now}' — while you scroll, this group's header stays stuck to the top until the next header pushes it out.`,
    off: (now: string) => `Now in group '${now}' — the header scrolls away with the rows.`,
  },
};

export function StickySectionHeader({ locale = "ko" }: { locale?: Locale }) {
  const tx = STICKY_TEXT[locale];
  const GROUPS = tx.groups;
  const [sticky, setSticky] = useState(true);
  const [now, setNow] = useState(GROUPS[0][0]);
  const box = useRef<HTMLDivElement>(null);
  const onScroll = () => {
    const b = box.current;
    if (!b) return;
    const top = b.getBoundingClientRect().top;
    let cur = GROUPS[0][0];
    for (const sec of b.querySelectorAll<HTMLElement>("section")) if (sec.getBoundingClientRect().top - top <= 1) cur = sec.dataset.group!;
    setNow(cur);
  };
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Check label={tx.check} checked={sticky} onChange={setSticky} />
      <div ref={box} tabIndex={0} role="region" aria-label={tx.region} onScroll={onScroll} className={scrollBox} style={{ height: 200 }}>
        {GROUPS.map(([g, names]) => (
          <section key={g} data-group={g}>
            <h3 className={`${sticky ? "sticky top-0" : ""} bg-accent-soft px-3 py-1 text-sm font-bold`}>{g}</h3>
            <ul>
              {names.map((n) => (
                <li key={n} className="border-b border-line px-3 py-2 text-sm">
                  {n}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Status msg={sticky ? tx.on(now) : tx.off(now)} />
    </div>
  );
}

/* ───────── 스크롤 막대 ───────── */

const SCROLLBAR_TEXT = {
  ko: {
    state: (scrolls: boolean, bar: number, hidden: boolean) =>
      `${scrolls ? "스크롤할 내용이 더 있어요" : "내용이 다 보여요"} · 막대 자리 ${bar}px${hidden ? " — 막대가 없어 더 있는 줄 모르기 쉬워요(NN/g)" : ""}`,
    short: "내용 짧게 (다 보이게)",
    region: "스크롤 막대 체험 상자",
    item: (n: number) => `알림 ${n}`,
    note: "휴대폰·일부 운영체제는 막대를 스크롤할 때만 겹쳐 보여 줘서 자리가 0px일 수 있어요.",
    top: "맨 위로",
  },
  en: {
    state: (scrolls: boolean, bar: number, hidden: boolean) =>
      `${scrolls ? "There's more content to scroll" : "All the content is visible"} · scrollbar space ${bar}px${hidden ? " — with no scrollbar, it's easy to miss that there's more (NN/g)" : ""}`,
    short: "Shorten the content (so it all fits)",
    region: "Scrollbar demo box",
    item: (n: number) => `Notification ${n}`,
    note: "Phones and some operating systems overlay the scrollbar only while you scroll, so the space can be 0px.",
    top: "Back to top",
  },
};

export function Scrollbar({ locale = "ko" }: { locale?: Locale }) {
  const tx = SCROLLBAR_TEXT[locale];
  const [width, setWidth] = useState("auto");
  const [gutter, setGutter] = useState("auto");
  const [short, setShort] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [state, setState] = useState("");
  useLayoutEffect(() => {
    const b = box.current;
    if (!b) return;
    const scrolls = b.scrollHeight > b.clientHeight;
    const bar = b.offsetWidth - b.clientWidth - 2; // 테두리 2px 빼기
    setState(tx.state(scrolls, Math.max(0, bar), width === "none" && scrolls));
  }, [width, gutter, short, tx]);
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Controls>
        <Select label="scrollbar-width" value={width} options={["auto", "thin", "none"].map((v) => ({ value: v, label: v }))} onChange={setWidth} />
        <Select label="scrollbar-gutter" value={gutter} options={["auto", "stable"].map((v) => ({ value: v, label: v }))} onChange={setGutter} />
      </Controls>
      <Check label={tx.short} checked={short} onChange={setShort} />
      <div ref={box} data-scroll tabIndex={0} role="region" aria-label={tx.region} className={scrollBox} style={{ height: 160, scrollbarWidth: width as "auto", scrollbarGutter: gutter as "auto" }}>
        <ul className="p-2 text-sm">
          {Array.from({ length: short ? 3 : 14 }, (_, i) => (
            <li key={i} className="border-b border-line py-1.5">
              {tx.item(i + 1)}
            </li>
          ))}
        </ul>
      </div>
      <Status msg={state} />
      <p className="text-xs text-ink-muted">{tx.note}</p>
      <button type="button" className={secondaryBtn} onClick={() => box.current?.scrollTo({ top: 0 })}>
        {tx.top}
      </button>
    </div>
  );
}
