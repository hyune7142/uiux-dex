"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { Live, Pick, Pills } from "./ux";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

// T-13 묶음 1: 시각 스타일(글래스모피즘·뉴모피즘·플랫·스큐어모피즘·미니멀·브루탈)과
// 깊이·모양(엘리베이션·그림자·모서리 반경·알약·테두리·재질·블렌드 모드·CSS 필터) 체험.
// 값을 바꾸면 무대가 바로 바뀌고, 지금 상태와 CSS 값을 글(role=status)로도 알린다.

const note = "mt-2 text-xs text-ink-muted";
const code = "mt-2 block overflow-x-auto rounded-lg bg-plate px-3 py-2 font-mono text-xs whitespace-pre text-ink";

/** 이름표 + 값 + 범위 입력 */
function Range({ label, value, min, max, step = 1, unit = "px", onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  const id = useId();
  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-bold text-ink-muted">
          {label}
        </label>
        <span className="text-sm font-bold tabular-nums">
          {value}
          {unit}
        </span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={`${value}${unit}`} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 h-8 w-full cursor-pointer accent-accent" />
    </div>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-accent" />
      {label}
    </label>
  );
}

/** 알록달록한 배경 그림(장식). 뒤가 비치거나 섞이는 효과를 보기 위한 무대 */
function Scenery({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative h-48 overflow-hidden rounded-xl bg-[linear-gradient(135deg,#ffd6a5,#fdffb6_35%,#caffbf_60%,#9bf6ff)] dark:bg-[linear-gradient(135deg,#3a2a5c,#1f3b57_45%,#174a3c)] ${className}`}>
      <span className="absolute top-4 left-6 size-20 rounded-full bg-[#ff5d8f] dark:bg-[#b8325e]" />
      <span className="absolute top-16 right-8 size-24 rounded-[28px] bg-[#3a86ff] rotate-12 dark:bg-[#2456b0]" />
      <span className="absolute bottom-3 left-1/3 h-10 w-36 rounded-full bg-[#8338ec] dark:bg-[#5a23a8]" />
      <span className="absolute bottom-6 left-4 text-2xl font-black text-[#1d1d1f] dark:text-[#f5f5f7]">PHOTO</span>
      {children}
    </div>
  );
}

/* ───────── 글래스모피즘: 흐림·불투명도 조절 ───────── */

const GLASS_TEXT = {
  ko: {
    clear: "흐림이 없어 뒤 그림이 또렷이 비쳐요 — 글자가 그 위에 겹쳐 읽기 어려울 수 있어요.",
    solid: "불투명에 가까워 유리라기보다 그냥 판이에요.",
    heavy: "흐림이 세서 뒤 그림이 색만 남고 형태가 섞여요.",
    soft: "뒤 그림의 색과 윤곽이 흐릿하게 비쳐요.",
    weather: "오늘의 날씨",
    temp: "맑음 21°",
    blur: "배경 흐림 (backdrop-filter)",
    alpha: "바탕 불투명도",
    edge: "옅은 테두리",
    note: "NN/g: 유리처럼 보이게 하는 두 가지는 불투명도와 배경 흐림. 배경이 복잡할수록 흐림을 더 세게.",
  },
  en: {
    clear: "With no blur, the picture behind shows through sharply — text on top can be hard to read.",
    solid: "Nearly opaque, it’s more of a plain panel than glass.",
    heavy: "The blur is so strong that only the colors behind remain and shapes melt together.",
    soft: "The colors and outlines behind show through softly.",
    weather: "Today’s weather",
    temp: "Sunny 21°",
    blur: "Background blur (backdrop-filter)",
    alpha: "Panel opacity",
    edge: "Subtle border",
    note: "NN/g: the two things that make something look like glass are opacity and background blur. The busier the background, the stronger the blur.",
  },
};

export function Glassmorphism({ locale = "ko" }: { locale?: Locale }) {
  const x = GLASS_TEXT[locale];
  const [blur, setBlur] = useState(16);
  const [alpha, setAlpha] = useState(30);
  const [edge, setEdge] = useState(true);
  const look = blur === 0 ? (alpha < 60 ? x.clear : x.solid) : blur >= 30 ? x.heavy : x.soft;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Scenery>
        <div
          className="absolute inset-x-8 top-10 rounded-2xl p-4 text-ink"
          style={{
            background: `color-mix(in srgb, var(--surface) ${alpha}%, transparent)`,
            backdropFilter: `blur(${blur}px)`,
            WebkitBackdropFilter: `blur(${blur}px)`,
            boxShadow: edge ? "inset 0 0 0 1px color-mix(in srgb, white 45%, transparent)" : "none",
          }}
        >
          <p className="text-sm font-semibold">{x.weather}</p>
          <p className="mt-1 text-3xl font-bold">{x.temp}</p>
        </div>
      </Scenery>
      <div className="mt-3 space-y-1">
        <Range label={x.blur} value={blur} min={0} max={40} onChange={setBlur} />
        <Range label={x.alpha} value={alpha} min={0} max={90} step={5} unit="%" onChange={setAlpha} />
        <Check label={x.edge} checked={edge} onChange={setEdge} />
      </div>
      <Live className="mt-1">{look}</Live>
      <code className={code}>{`background: color-mix(in srgb, var(--surface) ${alpha}%, transparent);\nbackdrop-filter: blur(${blur}px);`}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 뉴모피즘: 평평·튀어나온·눌린 ───────── */

type Neu = "flat" | "raised" | "pressed";
const DARK_SH = "color-mix(in srgb, var(--plate) 72%, black)";
const LIGHT_SH = "color-mix(in srgb, var(--plate) 70%, white)";

const NEU_TEXT = {
  ko: {
    flat: "그림자가 없으면 배경과 같은 색이라 판이 보이지 않아요.",
    raised: "밝은 그림자(왼쪽 위)와 어두운 그림자(오른쪽 아래)로 배경에서 튀어나온 듯 보여요.",
    pressed: "inset 그림자로 배경 안으로 눌린 듯 보여요 — 눌린 상태 표현에 써요.",
    play: "재생",
    legend: "모양",
    optFlat: "그림자 없음",
    optRaised: "튀어나온",
    optPressed: "눌린",
    edge: "테두리 더하기 (대비 보강)",
    edgeLive: " 테두리가 있어 판의 경계가 그림자 없이도 보여요.",
    bg: "(배경과 같은 색)",
    raisedCode: "8px 8px 16px (어두운), -8px -8px 16px (밝은)",
    pressedCode: "inset 6px 6px 12px (어두운), inset -6px -6px 12px (밝은)",
    note: "IxDF·CSS-Tricks: 대비가 낮아 접근성 비판을 받는다. 상태가 많은 버튼·입력보다 정적인 카드에.",
  },
  en: {
    flat: "With no shadow, the panel is the same color as the background, so you can’t see it.",
    raised: "A light shadow (top left) and a dark shadow (bottom right) make it look raised from the background.",
    pressed: "Inset shadows make it look pressed into the background — used to show a pressed state.",
    play: "Play",
    legend: "Shape",
    optFlat: "No shadow",
    optRaised: "Raised",
    optPressed: "Pressed",
    edge: "Add a border (more contrast)",
    edgeLive: " The border shows the panel’s edge even without shadows.",
    bg: "(same color as the background)",
    raisedCode: "8px 8px 16px (dark), -8px -8px 16px (light)",
    pressedCode: "inset 6px 6px 12px (dark), inset -6px -6px 12px (light)",
    note: "IxDF · CSS-Tricks: criticized for accessibility because of its low contrast. Better for static cards than for buttons and inputs with many states.",
  },
};

export function Neumorphism({ locale = "ko" }: { locale?: Locale }) {
  const x = NEU_TEXT[locale];
  const [mode, setMode] = useState<Neu>("raised");
  const [edge, setEdge] = useState(false);
  const shadow = {
    flat: "none",
    raised: `8px 8px 16px ${DARK_SH}, -8px -8px 16px ${LIGHT_SH}`,
    pressed: `inset 6px 6px 12px ${DARK_SH}, inset -6px -6px 12px ${LIGHT_SH}`,
  }[mode];
  const text = x[mode];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-48 items-center justify-center rounded-xl bg-plate">
        <div className={`flex size-32 flex-col items-center justify-center rounded-[28px] bg-plate text-ink ${edge ? "border border-ink-muted" : ""}`} style={{ boxShadow: shadow }}>
          <span className="text-3xl">▶</span>
          <span className="mt-1 text-sm font-semibold">{x.play}</span>
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <Pills legend={x.legend} value={mode} options={[{ value: "flat", label: x.optFlat }, { value: "raised", label: x.optRaised }, { value: "pressed", label: x.optPressed }]} onChange={setMode} />
        <Check label={x.edge} checked={edge} onChange={setEdge} />
      </div>
      <Live className="mt-1">{text}{edge ? x.edgeLive : ""}</Live>
      <code className={code}>{`background: ${x.bg};\nbox-shadow: ${mode === "flat" ? "none" : mode === "raised" ? x.raisedCode : x.pressedCode};`}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 플랫 디자인·스큐어모피즘: 같은 화면을 세 스타일로 ───────── */

type Surface = "skeuo" | "flat" | "flat2";
const SURFACE_TEXT = {
  ko: {
    result: {
      skeuo: "스큐어모피즘: 휴지통은 뚜껑 있는 실물처럼, 버튼은 광택과 입체로, 입력 칸은 파인 듯 — 무엇을 하는지 실물에 기대 알려 줘요.",
      flat: "플랫(완전히 평평): 광택·입체가 없어요. 버튼과 링크가 글자와 비슷해져 무엇을 누를 수 있는지 단서가 약해요(NN/g).",
      flat2: "플랫 2.0: 대부분 평평하되 버튼은 채우고 링크엔 밑줄, 떠 있는 버튼에만 은은한 그림자 — 단순함과 단서를 함께(NN/g).",
    } as Record<Surface, string>,
    trash: "휴지통 3개",
    empty: "모두 비우기",
    search: "메모 검색",
    save: "저장",
    legend: "스타일",
    options: { skeuo: "스큐어모피즘", flat: "플랫", flat2: "플랫 2.0" },
  },
  en: {
    result: {
      skeuo: "Skeuomorphism: the trash can looks like a real one with a lid, the button is glossy and 3D, the input looks carved in — it leans on real objects to show what each thing does.",
      flat: "Flat (completely flat): no gloss or 3D. Buttons and links start to look like plain text, so the cues for what you can click are weak (NN/g).",
      flat2: "Flat 2.0: mostly flat, but the button is filled, the link is underlined, and only the floating button gets a subtle shadow — simplicity and cues together (NN/g).",
    } as Record<Surface, string>,
    trash: "Trash · 3 items",
    empty: "Empty all",
    search: "Search notes",
    save: "Save",
    legend: "Style",
    options: { skeuo: "Skeuomorphism", flat: "Flat", flat2: "Flat 2.0" },
  },
};

function SurfaceStyles({ initial, locale = "ko" }: { initial: Surface; locale?: Locale }) {
  const x = SURFACE_TEXT[locale];
  const [s, setS] = useState<Surface>(initial);
  const skeuo = s === "skeuo";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`rounded-xl p-4 ${skeuo ? "bg-[linear-gradient(#f3ead8,#e4d6b8)] text-[#3b2f1e] dark:bg-[linear-gradient(#3b3328,#2a241c)] dark:text-[#f3ead8]" : "bg-surface text-ink"} ${s === "flat" ? "" : "border border-line"}`}>
        <div className="flex items-center gap-3">
          <span className={`flex size-12 items-center justify-center text-2xl ${skeuo ? "rounded-lg bg-[linear-gradient(#cfd4da,#8d96a0)] shadow-[inset_0_2px_0_rgb(255_255_255/0.6),0_3px_6px_rgb(0_0_0/0.35)]" : ""}`}>{skeuo ? "🗑️" : <TrashLine />}</span>
          <div className="flex-1">
            <p className="text-sm font-bold">{x.trash}</p>
            <p className={`text-sm ${s === "flat" ? "" : "underline underline-offset-4"} ${s === "flat" ? "" : "text-accent"} ${skeuo ? "text-[#1a4fa0] dark:text-[#9cc3ff]" : ""}`}>{x.empty}</p>
          </div>
        </div>
        <div className={`mt-3 h-10 rounded-lg px-3 text-sm leading-10 ${skeuo ? "bg-white/80 shadow-[inset_0_2px_4px_rgb(0_0_0/0.35)] dark:bg-black/40" : s === "flat" ? "bg-plate" : "border border-line bg-surface"}`}>{x.search}</div>
        <div className="mt-3 flex items-center gap-2">
          <span
            className={`inline-flex h-10 items-center rounded-lg px-4 text-sm font-semibold ${
              skeuo ? "bg-[linear-gradient(#6aa8ff,#1f5fd1)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_2px_4px_rgb(0_0_0/0.4)]" : s === "flat" ? "text-ink" : "bg-accent text-accent-ink"
            }`}
          >
            {x.save}
          </span>
          <span className={`ml-auto flex size-11 items-center justify-center rounded-full text-xl ${skeuo ? "bg-[linear-gradient(#ffb36b,#e0701c)] text-white shadow-[0_3px_6px_rgb(0_0_0/0.4)]" : s === "flat" ? "bg-plate" : "bg-accent text-accent-ink shadow-[0_4px_10px_rgb(0_0_0/0.18)]"}`}>+</span>
        </div>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={s} options={[{ value: "skeuo", label: x.options.skeuo }, { value: "flat", label: x.options.flat }, { value: "flat2", label: x.options.flat2 }]} onChange={setS} />
      </div>
      <Live className="mt-2">{x.result[s]}</Live>
    </div>
  );
}

function TrashLine() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </svg>
  );
}

export const FlatDesign = ({ locale = "ko" }: { locale?: Locale }) => <SurfaceStyles initial="flat" locale={locale} />;
export const Skeuomorphism = ({ locale = "ko" }: { locale?: Locale }) => <SurfaceStyles initial="skeuo" locale={locale} />;

/* ───────── 미니멀리즘·브루탈리즘: 같은 요금 카드를 네 스타일로 ───────── */

type Landing = "busy" | "minimal" | "brut" | "neo";
const LANDING_TEXT = {
  ko: {
    result: {
      busy: "꽉 찬: 배지·그라디언트·그림자·여러 색이 서로 눈길을 다퉈요.",
      minimal: "미니멀: 흑백에 강조색은 버튼 하나, 넓은 여백, 큰 글자 — 꼭 필요한 것만 남겼어요(NN/g 특징).",
      brut: "브루탈(날것): 기본 글꼴·검은 글자·파란 밑줄 링크, 꾸밈 없는 HTML 그대로(NN/g·Smashing Magazine).",
      neo: "네오 브루탈리즘: 강한 색 면, 두꺼운 검정 테두리, 흐림 없는 오프셋 그림자, 그라디언트 없음(NN/g).",
    } as Record<Landing, string>,
    badges: ["인기!", "30% 할인", "한정"],
    plan: "프로 요금제",
    price: "월 9,900원",
    perks: "✨ 무제한 저장 · 🚀 빠른 동기화 · 💬 우선 지원 · 🎁 보너스",
    start: "시작하기",
    legend: "스타일",
    options: { busy: "꽉 찬", minimal: "미니멀", brut: "날것", neo: "네오 브루탈" },
  },
  en: {
    result: {
      busy: "Busy: badges, gradients, shadows and many colors all compete for attention.",
      minimal: "Minimal: black and white with one accent color on the button, generous whitespace, large type — only what's essential remains (NN/g's characteristics).",
      brut: "Brutal (raw): default font, black text, blue underlined link — plain, undecorated HTML as is (NN/g, Smashing Magazine).",
      neo: "Neobrutalism: bold color blocks, thick black borders, offset shadows with no blur, no gradients (NN/g).",
    } as Record<Landing, string>,
    badges: ["Popular!", "30% off", "Limited"],
    plan: "Pro plan",
    price: "$9.90/mo",
    perks: "✨ Unlimited storage · 🚀 Fast sync · 💬 Priority support · 🎁 Bonus",
    start: "Get started",
    legend: "Style",
    options: { busy: "Busy", minimal: "Minimal", brut: "Raw", neo: "Neobrutal" },
  },
};

function LandingStyles({ initial, locale = "ko" }: { initial: Landing; locale?: Locale }) {
  const x = LANDING_TEXT[locale];
  const [m, setM] = useState<Landing>(initial);
  const card = {
    busy: "rounded-2xl bg-[linear-gradient(135deg,#ff9a9e,#fad0c4,#a1c4fd)] p-4 text-[#1d1d1f] shadow-[0_10px_24px_rgb(0_0_0/0.25)]",
    minimal: "rounded-xl bg-surface px-6 py-8 text-ink",
    brut: "bg-white p-3 font-mono text-black",
    neo: "border-[3px] border-black bg-[#ffe066] p-4 text-black shadow-[5px_5px_0_#000]",
  }[m];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="rounded-xl bg-plate p-3">
        <div className={card}>
          {m === "busy" && (
            <p className="flex flex-wrap gap-1 text-[11px] font-bold">
              <span className="rounded-full bg-[#ff006e] px-2 text-white">{x.badges[0]}</span>
              <span className="rounded-full bg-[#3a86ff] px-2 text-white">{x.badges[1]}</span>
              <span className="rounded-full bg-[#06d6a0] px-2 text-black">{x.badges[2]}</span>
            </p>
          )}
          <p className={m === "minimal" ? "text-sm text-ink-muted" : "text-sm font-bold"}>{x.plan}</p>
          <p className={m === "minimal" ? "mt-2 text-4xl font-bold tracking-tight" : m === "brut" ? "mt-1 text-xl" : "mt-1 text-2xl font-black"}>{x.price}</p>
          {m === "busy" && <p className="mt-1 text-xs">{x.perks}</p>}
          {m === "brut" ? (
            <p className="mt-2 text-sm text-[#0000ee] underline">{x.start}</p>
          ) : (
            <span
              className={`mt-3 inline-flex h-10 items-center px-4 text-sm font-bold ${
                m === "busy" ? "rounded-full bg-[linear-gradient(90deg,#ff006e,#8338ec)] text-white shadow-lg" : m === "minimal" ? "rounded-lg bg-accent text-accent-ink" : "border-[3px] border-black bg-[#ff7ac6] text-black shadow-[3px_3px_0_#000]"
              }`}
            >
              {x.start}
            </span>
          )}
        </div>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={m} options={[{ value: "busy", label: x.options.busy }, { value: "minimal", label: x.options.minimal }, { value: "brut", label: x.options.brut }, { value: "neo", label: x.options.neo }]} onChange={setM} />
      </div>
      <Live className="mt-2">{x.result[m]}</Live>
    </div>
  );
}

export const Minimalism = ({ locale = "ko" }: { locale?: Locale }) => <LandingStyles initial="minimal" locale={locale} />;
export const Brutalism = ({ locale = "ko" }: { locale?: Locale }) => <LandingStyles initial="neo" locale={locale} />;

/* ───────── 엘리베이션: 단계 바꾸기, 호버하면 한 단계 위로 ───────── */

const LEVELS = ["sunken", "default", "raised", "overlay"] as const;
type Level = (typeof LEVELS)[number];
const LEVEL_CLASS: Record<Level, string> = {
  sunken: "bg-[color-mix(in_srgb,var(--plate)_80%,black)] dark:bg-[color-mix(in_srgb,var(--canvas)_85%,black)]",
  default: "bg-surface",
  raised: "bg-surface shadow-[0_1px_1px_rgb(0_0_0/0.25),0_0_1px_rgb(0_0_0/0.31)] dark:bg-[color-mix(in_srgb,var(--surface)_92%,white)] dark:shadow-[0_1px_1px_rgb(0_0_0/0.5),0_0_1px_rgb(0_0_0/0.5)]",
  overlay: "bg-surface shadow-[0_8px_12px_rgb(9_30_66/0.15),0_0_1px_rgb(9_30_66/0.31)] dark:bg-[color-mix(in_srgb,var(--surface)_84%,white)] dark:shadow-[0_8px_12px_rgb(0_0_0/0.6),0_0_1px_rgb(0_0_0/0.6)]",
};
const LEVEL_TEXT: Record<Locale, Record<Level, string>> = {
  ko: {
    sunken: "sunken(가장 낮음): 다른 내용이 놓이는 우물 같은 면 — 칸반 보드의 열.",
    default: "default(기준): 떠 있지 않은 평평한 면 — 본문의 시작점.",
    raised: "raised: 조금 떠 있는 면 — 옮길 수 있는 카드. 면 + 그림자 짝.",
    overlay: "overlay(가장 높음): 다른 UI 위에 뜨는 면 — 모달·드롭다운 메뉴·떠 있는 툴바.",
  },
  en: {
    sunken: "sunken (lowest): a well-like surface that holds other content — a column on a Kanban board.",
    default: "default (baseline): a flat surface that isn’t lifted — where the page content starts.",
    raised: "raised: a slightly lifted surface — a card you can move. A surface + shadow pair.",
    overlay: "overlay (highest): a surface that floats above other UI — modals, dropdown menus, floating toolbars.",
  },
};
const ELEV_TEXT = {
  ko: {
    card: "할 일 카드",
    legend: "높이 단계 (애틀래시안 이름)",
    hover: "호버(가리키기) 흉내 — 한 단계 위로",
    hovered: (level: string) => ` (호버로 ${level}에서 한 단계 올렸어요)`,
    note: "다크 모드로 바꿔 보세요 — 그림자가 잘 안 보이는 대신 높을수록 면이 밝아져요(애틀래시안). 머티리얼 3도 색으로 높이를 나타내요.",
  },
  en: {
    card: "To-do card",
    legend: "Elevation level (Atlassian names)",
    hover: "Simulate hover — one level up",
    hovered: (level: string) => ` (hover raised it one level from ${level})`,
    note: "Try dark mode — shadows are harder to see, so higher surfaces get lighter instead (Atlassian). Material 3 also shows elevation with color.",
  },
};

export function Elevation({ locale = "ko" }: { locale?: Locale }) {
  const x = ELEV_TEXT[locale];
  const [level, setLevel] = useState<Level>("raised");
  const [hover, setHover] = useState(false);
  const shown = hover ? LEVELS[Math.min(LEVELS.indexOf(level) + 1, 3)] : level;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-44 items-center justify-center rounded-xl bg-canvas p-4">
        <div
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => setHover(false)}
          className={`w-48 rounded-xl p-4 text-ink transition-[box-shadow,background-color] duration-200 motion-reduce:transition-none ${LEVEL_CLASS[shown]}`}
        >
          <p className="text-sm font-bold">{x.card}</p>
          <p className="mt-1 text-xs text-ink-muted">{shown}</p>
        </div>
      </div>
      <div className="mt-3 space-y-2">
        <Pills legend={x.legend} value={level} options={LEVELS.map((l) => ({ value: l, label: l }))} onChange={setLevel} />
        <Check label={x.hover} checked={hover} onChange={setHover} />
      </div>
      <Live className="mt-1">
        {LEVEL_TEXT[locale][shown]}
        {hover && level !== "overlay" ? x.hovered(level) : ""}
      </Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 그림자: 종류·거리·흐림·진하기 ───────── */

type ShadowKind = "drop" | "inset" | "text";

const SHADOW_TEXT = {
  ko: {
    near: "날카롭고 짧은 그림자라 면에 붙어 있는 듯 가깝게",
    far: "크고 부드러운 그림자라 더 멀리 떠 있는 듯",
    mid: "적당히 떠 있는 듯",
    textSample: "그림자",
    card: "카드",
    legend: "종류",
    drop: "바깥",
    inset: "안쪽 inset",
    text: "글자",
    y: "아래로 거리 (Y)",
    blur: "흐림",
    opacity: "진하기",
    insetLive: "inset: 그림자가 테두리 안쪽에 생겨 눌린 듯 보여요.",
    textLive: "text-shadow: 글자 모양을 따라가요(퍼짐·inset 없음).",
    dropLive: (size: string) => `${size} 보여요(플루언트: 날카로우면 가깝게, 크고 부드러우면 멀게).`,
  },
  en: {
    near: "A sharp, short shadow makes it look close, almost touching the surface",
    far: "A large, soft shadow makes it look like it floats farther away",
    mid: "It looks moderately lifted",
    textSample: "Shadow",
    card: "Card",
    legend: "Type",
    drop: "Outer",
    inset: "Inner inset",
    text: "Text",
    y: "Downward offset (Y)",
    blur: "Blur",
    opacity: "Strength",
    insetLive: "inset: the shadow appears inside the edge, so it looks pressed in.",
    textLive: "text-shadow: follows the shape of the letters (no spread or inset).",
    dropLive: (size: string) => `${size} (Fluent: sharp means close, large and soft means far).`,
  },
};

export function Shadow({ locale = "ko" }: { locale?: Locale }) {
  const x = SHADOW_TEXT[locale];
  const [kind, setKind] = useState<ShadowKind>("drop");
  const [y, setY] = useState(8);
  const [blurR, setBlurR] = useState(16);
  const [op, setOp] = useState(20);
  const color = `rgb(0 0 0 / ${op}%)`;
  const value = `${kind === "inset" ? "inset " : ""}0 ${y}px ${blurR}px ${color}`;
  const style: CSSProperties = kind === "text" ? { textShadow: `0 ${y}px ${blurR}px ${color}` } : { boxShadow: value };
  const size = blurR <= 4 && y <= 4 ? x.near : blurR >= 24 ? x.far : x.mid;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-44 items-center justify-center rounded-xl bg-canvas p-4">
        {kind === "text" ? (
          <p className="text-4xl font-black text-ink" style={style}>
            {x.textSample}
          </p>
        ) : (
          <div className="flex size-32 items-center justify-center rounded-2xl bg-surface text-sm font-bold text-ink" style={style}>
            {x.card}
          </div>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.legend} value={kind} options={[{ value: "drop", label: x.drop }, { value: "inset", label: x.inset }, { value: "text", label: x.text }]} onChange={setKind} />
        <Range label={x.y} value={y} min={0} max={24} onChange={setY} />
        <Range label={x.blur} value={blurR} min={0} max={48} onChange={setBlurR} />
        <Range label={x.opacity} value={op} min={5} max={60} step={5} unit="%" onChange={setOp} />
      </div>
      <Live className="mt-1">{kind === "inset" ? x.insetLive : kind === "text" ? x.textLive : x.dropLive(size)}</Live>
      <code className={code}>{kind === "text" ? `text-shadow: 0 ${y}px ${blurR}px ${color};` : `box-shadow: ${value};`}</code>
    </div>
  );
}

/* ───────── 모서리 반경: 값 조절 + 겹친 모서리 맞추기 ───────── */

const RADIUS_TEXT = {
  ko: {
    label: "모서리 반경 (border-radius)",
    check: (pad: number) => `안쪽 반경 = 바깥 − 여백(${pad}px)`,
    fit: (r: number, pad: number, inner: number) => `안쪽 그림은 ${r} − ${pad} = ${inner}px로 맞췄어요 — 두 모서리가 나란히 보여요(머티리얼 3 optical roundness).`,
    same: (r: number) => `안쪽도 같은 ${r}px라 두 모서리 사이 틈이 고르지 않아 보여요.`,
    note: "참고 값: 플루언트 기본 4px, 애틀래시안 버튼 6px·카드 8px·모달 12px, 머티리얼 3 0~48dp 10단계.",
  },
  en: {
    label: "Corner radius (border-radius)",
    check: (pad: number) => `Inner radius = outer − padding (${pad}px)`,
    fit: (r: number, pad: number, inner: number) => `The inner image is set to ${r} − ${pad} = ${inner}px — the two corners look parallel (Material 3 optical roundness).`,
    same: (r: number) => `The inner image also uses ${r}px, so the gap between the two corners looks uneven.`,
    note: "Reference values: Fluent default 4px; Atlassian buttons 6px · cards 8px · modals 12px; Material 3 has 10 steps from 0 to 48dp.",
  },
};

export function CornerRadius({ locale = "ko" }: { locale?: Locale }) {
  const x = RADIUS_TEXT[locale];
  const [r, setR] = useState(24);
  const [fit, setFit] = useState(true);
  const pad = 12;
  const inner = fit ? Math.max(0, r - pad) : r;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-48 items-center justify-center rounded-xl bg-canvas">
        <div className="w-56 bg-surface text-ink shadow-[0_0_0_1px_var(--line)]" style={{ borderRadius: r, padding: pad }}>
          <div className="h-20 bg-[linear-gradient(135deg,#ff5d8f,#3a86ff)]" style={{ borderRadius: inner }} />
          <p className="mt-2 px-1 text-sm font-bold">
            {locale === "en" ? (
              <>
                Outer {r}px · Inner {inner}px
              </>
            ) : (
              <>
                바깥 {r}px · 안쪽 {inner}px
              </>
            )}
          </p>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <Range label={x.label} value={r} min={0} max={48} step={2} onChange={setR} />
        <Check label={x.check(pad)} checked={fit} onChange={setFit} />
      </div>
      <Live className="mt-1">{fit ? x.fit(r, pad, inner) : x.same(r)}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 알약 모양: 999px vs 50% vs 작은 값 ───────── */

type PillMode = "999" | "50" | "8";

const PILL_TEXT = {
  ko: {
    live: {
      "999": "999px: 높이 절반보다 큰 값이라 높이가 바뀌어도 양 끝이 늘 반원이에요 — 알약 모양.",
      "50": "50%: 가로는 폭의, 세로는 높이의 절반이라 가로로 긴 버튼은 양 끝이 타원이 돼요(MDN).",
      "8": "8px: 모서리만 살짝 둥근 네모예요 — 알약이 아니에요.",
    },
    subscribe: "구독하기",
    tags: ["디자인", "모션"],
    legend: "border-radius 값",
    height: "버튼 높이",
  },
  en: {
    live: {
      "999": "999px: larger than half the height, so both ends stay semicircles even when the height changes — a pill shape.",
      "50": "50%: half the width horizontally and half the height vertically, so a wide button gets elliptical ends (MDN).",
      "8": "8px: a rectangle with only slightly rounded corners — not a pill.",
    },
    subscribe: "Subscribe",
    tags: ["Design", "Motion"],
    legend: "border-radius value",
    height: "Button height",
  },
};

export function PillShape({ locale = "ko" }: { locale?: Locale }) {
  const x = PILL_TEXT[locale];
  const [mode, setMode] = useState<PillMode>("999");
  const [h, setH] = useState(44);
  const radius = mode === "999" ? "999px" : mode === "50" ? "50%" : "8px";
  const text = x.live[mode];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-40 flex-col items-center justify-center gap-3 rounded-xl bg-canvas">
        <span className="inline-flex items-center bg-accent px-8 text-sm font-bold text-accent-ink" style={{ height: h, borderRadius: radius }}>
          {x.subscribe}
        </span>
        <span className="flex gap-2">
          {x.tags.map((t) => (
            <span key={t} className="inline-flex h-8 items-center border border-line bg-surface px-3 text-[13px] font-medium text-ink" style={{ borderRadius: radius }}>
              {t}
            </span>
          ))}
        </span>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.legend} value={mode} options={[{ value: "999", label: "999px" }, { value: "50", label: "50%" }, { value: "8", label: "8px" }]} onChange={setMode} />
        <Range label={x.height} value={h} min={28} max={64} step={4} onChange={setH} />
      </div>
      <Live className="mt-1">{text}</Live>
    </div>
  );
}

/* ───────── 테두리: 상태와 두께 ───────── */

type BorderState = "default" | "selected" | "focused" | "both";

const BORDER_TEXT = {
  ko: {
    items: ["월간 보고서", "주간 회의록", "할 일 목록"],
    legend: "가운데 카드 상태",
    optDefault: "기본",
    optSelected: "고름",
    optFocused: "초점",
    optBoth: "고름+초점",
    width: "기본 테두리 두께",
    defaultLive: (w: number) => `기본: ${w}px 회색 테두리(애틀래시안 기본 1px).`,
    selectedLive: "고름: 2px 강조색 테두리 + ✓ — 두께와 색을 함께 바꿨어요.",
    focusedLive: "초점: 카드에서 2px 떨어진 2px 초점 고리 — 테두리와 따로 그려요.",
    bothLive: "고름 + 초점: 고른 테두리와 초점 고리가 둘 다 보여요(애틀래시안: 고름을 초점이 가리지 않게).",
  },
  en: {
    items: ["Monthly report", "Weekly meeting notes", "To-do list"],
    legend: "Middle card state",
    optDefault: "Default",
    optSelected: "Selected",
    optFocused: "Focused",
    optBoth: "Selected + focused",
    width: "Default border width",
    defaultLive: (w: number) => `Default: ${w}px gray border (Atlassian default is 1px).`,
    selectedLive: "Selected: 2px accent border + ✓ — width and color change together.",
    focusedLive: "Focused: a 2px focus ring 2px away from the card — drawn separately from the border.",
    bothLive: "Selected + focused: both the selected border and the focus ring show (Atlassian: focus shouldn’t hide selection).",
  },
};

export function Border({ locale = "ko" }: { locale?: Locale }) {
  const x = BORDER_TEXT[locale];
  const [state, setState] = useState<BorderState>("default");
  const [w, setW] = useState(1);
  const sel = state === "selected" || state === "both";
  const foc = state === "focused" || state === "both";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="space-y-2 rounded-xl bg-canvas p-4">
        {x.items.map((t, i) => {
          const target = i === 1;
          return (
            <div
              key={t}
              className="rounded-lg bg-surface px-3 py-2 text-sm font-semibold text-ink"
              style={{
                border: `${target && sel ? 2 : w}px solid ${target && sel ? "var(--accent)" : "var(--line)"}`,
                outline: target && foc ? "2px solid var(--ink)" : "none",
                outlineOffset: 2,
              }}
            >
              {t}
              {target && sel ? " ✓" : ""}
            </div>
          );
        })}
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.legend} value={state} options={[{ value: "default", label: x.optDefault }, { value: "selected", label: x.optSelected }, { value: "focused", label: x.optFocused }, { value: "both", label: x.optBoth }]} onChange={setState} />
        <Range label={x.width} value={w} min={1} max={4} onChange={setW} />
      </div>
      <Live className="mt-1">
        {state === "default" && x.defaultLive(w)}
        {state === "selected" && x.selectedLive}
        {state === "focused" && x.focusedLive}
        {state === "both" && x.bothLive}
      </Live>
    </div>
  );
}

/* ───────── 재질: Solid · Acrylic · Smoke ───────── */

type Mat = "solid" | "acrylic" | "smoke";
const MAT_TEXT = {
  ko: {
    mat: {
      solid: "Solid: 불투명 — 뒤가 전혀 비치지 않아요. 가장 흔한 재질(플루언트).",
      acrylic: "Acrylic: 젖빛 유리 같은 반투명 — 잠깐 뜨는 메뉴·팝오버에(플루언트).",
      smoke: "Smoke: 밑의 화면을 어둡게 눌러 다이얼로그를 강조 — 늘 반투명 검정(플루언트). 이 사전의 백드롭.",
    } as Record<Mat, string>,
    title: "삭제할까요?",
    body: "되돌릴 수 없어요.",
    menu: ["복사", "붙여넣기", "이름 바꾸기"],
    legend: "재질",
    note: "애플은 두꺼운(불투명한) 재질은 글자 대비에, 얇은(반투명한) 재질은 뒤 맥락을 보여 주는 데 좋다고 해요.",
  },
  en: {
    mat: {
      solid: "Solid: opaque — nothing behind shows through. The most common material (Fluent).",
      acrylic: "Acrylic: translucent like frosted glass — for transient menus and popovers (Fluent).",
      smoke: "Smoke: dims the screen below to emphasize a dialog — always translucent black (Fluent). This dictionary's backdrop.",
    } as Record<Mat, string>,
    title: "Delete this?",
    body: "This can't be undone.",
    menu: ["Copy", "Paste", "Rename"],
    legend: "Material",
    note: "Apple says thicker (more opaque) materials are better for text contrast, and thinner (more translucent) ones for showing the context behind.",
  },
};

export function Material({ locale = "ko" }: { locale?: Locale }) {
  const t = MAT_TEXT[locale];
  const [m, setM] = useState<Mat>("acrylic");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Scenery>
        {m === "smoke" && <div className="absolute inset-0 bg-black/45" />}
        <div
          className={`absolute top-8 right-6 left-6 rounded-xl p-3 text-ink ${m === "smoke" ? "mx-auto max-w-56 bg-surface shadow-xl" : ""}`}
          style={
            m === "solid"
              ? { background: "var(--surface)", boxShadow: "0 0 0 1px var(--line)" }
              : m === "acrylic"
                ? { background: "color-mix(in srgb, var(--surface) 55%, transparent)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", boxShadow: "0 0 0 1px color-mix(in srgb, var(--line) 60%, transparent)" }
                : undefined
          }
        >
          {m === "smoke" ? (
            <>
              <p className="text-sm font-bold">{t.title}</p>
              <p className="mt-1 text-xs text-ink-muted">{t.body}</p>
            </>
          ) : (
            t.menu.map((x) => (
              <p key={x} className="py-1 text-sm font-semibold">
                {x}
              </p>
            ))
          )}
        </div>
      </Scenery>
      <div className="mt-3">
        <Pills legend={t.legend} value={m} options={[{ value: "solid", label: "Solid" }, { value: "acrylic", label: "Acrylic" }, { value: "smoke", label: "Smoke" }]} onChange={setM} />
      </div>
      <Live className="mt-2">{t.mat[m]}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 블렌드 모드: 모드 고르기 ───────── */

const MODES = ["normal", "multiply", "screen", "overlay", "darken", "lighten", "difference", "luminosity"] as const;
type Mode = (typeof MODES)[number];
const MODE_TEXT: Record<Locale, Record<Mode, string>> = {
  ko: {
    normal: "normal: 섞지 않아요 — 위 층이 그대로 덮어요.",
    multiply: "multiply: 투명 필름을 겹친 것처럼 — 대개 더 어두워져요(web.dev: 검정은 검정으로 남는다). 그래서 다크 모드의 어두운 배경 위에서는 글자가 거의 안 보일 수 있어요 — 어두운 바탕엔 screen을 비교해 보세요.",
    screen: "screen: multiply의 반대 — 대개 더 밝아져요(web.dev).",
    overlay: "overlay: multiply + screen — 어두운 곳은 더 어둡게, 밝은 곳은 더 밝게(web.dev).",
    darken: "darken: 채널마다 비교해 더 어두운 쪽을 골라요(web.dev).",
    lighten: "lighten: 채널마다 비교해 더 밝은 쪽을 골라요(web.dev).",
    difference: "difference: 사진 음화처럼 — 같은 색은 검정이 되고 차이는 뒤집혀요(web.dev).",
    luminosity: "luminosity: 위 층의 밝기에 뒤의 색상·채도를 합쳐요(web.dev).",
  },
  en: {
    normal: "normal: No blending — the top layer simply covers what's below.",
    multiply: "multiply: Like stacking transparent films — usually darker (web.dev: black stays black). So on a dark background in dark mode the text can become nearly invisible — compare it with screen on dark backgrounds.",
    screen: "screen: The opposite of multiply — usually lighter (web.dev).",
    overlay: "overlay: multiply + screen — dark areas get darker and light areas get lighter (web.dev).",
    darken: "darken: Compares each channel and keeps the darker one (web.dev).",
    lighten: "lighten: Compares each channel and keeps the lighter one (web.dev).",
    difference: "difference: Like a photo negative — identical colors turn black and differences are inverted (web.dev).",
    luminosity: "luminosity: Combines the top layer's luminosity with the hue and saturation of what's behind (web.dev).",
  },
};

export function BlendMode({ locale = "ko" }: { locale?: Locale }) {
  const [mode, setMode] = useState<Mode>("multiply");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Scenery className="isolate">
        <div className="absolute inset-y-6 left-1/2 w-40 -translate-x-1/2 rounded-2xl bg-[#00a6a6]" style={{ mixBlendMode: mode }} />
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-black text-[#ffbe0b]" style={{ mixBlendMode: mode }}>
          BLEND
        </p>
      </Scenery>
      <div className="mt-3">
        <Pick label="mix-blend-mode" value={mode} options={MODES.map((m) => ({ value: m, label: m }))} onChange={setMode} />
      </div>
      <Live className="mt-2">{MODE_TEXT[locale][mode]}</Live>
      <code className={code}>{`.layer { mix-blend-mode: ${mode}; }`}</code>
    </div>
  );
}

/* ───────── CSS 필터: 함수 고르고 세기 조절 ───────── */

const FILTERS = {
  blur: { label: "blur()", min: 0, max: 10, unit: "px", init: 4, css: (v: number) => `blur(${v}px)` },
  grayscale: { label: "grayscale()", min: 0, max: 100, unit: "%", init: 100, css: (v: number) => `grayscale(${v}%)` },
  brightness: { label: "brightness()", min: 20, max: 200, unit: "%", init: 140, css: (v: number) => `brightness(${v}%)` },
  contrast: { label: "contrast()", min: 20, max: 200, unit: "%", init: 160, css: (v: number) => `contrast(${v}%)` },
  "hue-rotate": { label: "hue-rotate()", min: 0, max: 360, unit: "deg", init: 120, css: (v: number) => `hue-rotate(${v}deg)` },
  sepia: { label: "sepia()", min: 0, max: 100, unit: "%", init: 100, css: (v: number) => `sepia(${v}%)` },
  "drop-shadow": { label: "drop-shadow()", min: 0, max: 16, unit: "px", init: 8, css: (v: number) => `drop-shadow(0 ${v}px ${v}px rgb(0 0 0 / 0.45))` },
} as const;
type Fn = keyof typeof FILTERS;

const FILTER_TEXT = {
  ko: {
    photo: "상품 사진",
    fn: "필터 함수",
    amount: "세기",
    shadow: "drop-shadow()는 투명한 부분을 빼고 사과 모양을 따라 그림자를 그려요(web.dev).",
    applied: (fn: string) => `왼쪽 상자 전체에 ${fn}를 걸었어요 — 안의 글자까지 함께 바뀌어요.`,
  },
  en: {
    photo: "Product photo",
    fn: "Filter function",
    amount: "Amount",
    shadow: "drop-shadow() skips the transparent parts and draws the shadow following the apple's shape (web.dev).",
    applied: (fn: string) => `${fn} is applied to the whole left box — even the text inside changes with it.`,
  },
};

export function CssFilter({ locale = "ko" }: { locale?: Locale }) {
  const x = FILTER_TEXT[locale];
  const [fn, setFn] = useState<Fn>("grayscale");
  const [v, setV] = useState<number>(FILTERS.grayscale.init);
  const f = FILTERS[fn];
  const value = f.css(v);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-48 items-center justify-center gap-6 rounded-xl bg-canvas">
        <div style={{ filter: fn === "drop-shadow" ? undefined : value }} className="w-40">
          <Scenery className="h-28" />
          <p className="mt-1 text-center text-sm font-bold text-ink">{x.photo}</p>
        </div>
        <span className="text-6xl" style={{ filter: fn === "drop-shadow" ? value : undefined }}>
          🍎
        </span>
      </div>
      <div className="mt-3 space-y-1">
        <Pick
          label={x.fn}
          value={fn}
          options={(Object.keys(FILTERS) as Fn[]).map((k) => ({ value: k, label: FILTERS[k].label }))}
          onChange={(k) => {
            setFn(k);
            setV(FILTERS[k].init);
          }}
        />
        <Range label={x.amount} value={v} min={f.min} max={f.max} unit={f.unit} onChange={setV} />
      </div>
      <Live className="mt-1">
        {fn === "drop-shadow" ? x.shadow : x.applied(f.label)}
      </Live>
      <code className={code}>{`filter: ${value};`}</code>
    </div>
  );
}
