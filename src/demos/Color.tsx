"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { contrastRatio, ratioText } from "@/lib/a11y";
import { Live, Pick, Pills } from "./ux";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

// T-13 묶음 2: 색. 견본 색은 테마와 상관없는 고정 값이라 라이트·다크 어디서든 같은 대비로 보인다.
// 값을 바꾸면 무대가 바로 바뀌고, 지금 상태와 대비 값을 글(role=status)로도 알린다.

const note = "mt-2 text-xs text-ink-muted";
const code = "mt-2 block overflow-x-auto rounded-lg bg-plate px-3 py-2 font-mono text-xs whitespace-pre text-ink";
const stage = "rounded-xl p-4";

/** hsl(색조 0~360, 채도·명도 0~100) → #rrggbb (CSS Color 4의 hsl→rgb 공식) */
export function hslHex(h: number, s: number, l: number) {
  const sat = s / 100;
  const lig = l / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const v = lig - sat * Math.min(lig, 1 - lig) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(v * 255).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/** 색조를 0~359로 되돌린다 (보색 등 더하고 뺀 값) */
export const wrapHue = (h: number) => ((h % 360) + 360) % 360;

/** 대비 판정 한 줄: 4.5:1 본문, 3:1 큰 글자 */
export function verdict(fg: string, bg: string, locale: Locale = "ko") {
  const r = contrastRatio(fg, bg);
  if (locale === "en") return `${ratioText(r)} — ${r >= 4.5 ? "passes for body text (4.5:1)" : r >= 3 ? "passes for large text only (3:1)" : "fails"}`;
  return `${ratioText(r)} — ${r >= 4.5 ? "본문 글자 통과(4.5:1)" : r >= 3 ? "큰 글자만 통과(3:1)" : "기준 미달"}`;
}

export function Range({ label, value, min, max, step = 1, unit = "", onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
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

/* ───────── 색 역할: 테마를 바꿔도 역할 이름은 그대로 ───────── */

type Theme = "light" | "dark" | "green";
type Roles = { surface: string; onSurface: string; muted: string; primary: string; onPrimary: string; outline: string; error: string };
const THEMES: Record<Theme, Roles> = {
  light: { surface: "#ffffff", onSurface: "#1b1b1f", muted: "#5d5e66", primary: "#3a50c8", onPrimary: "#ffffff", outline: "#c4c6d0", error: "#ba1a1a" },
  dark: { surface: "#1b1b1f", onSurface: "#e4e1e6", muted: "#c6c5d0", primary: "#b9c3ff", onPrimary: "#14287a", outline: "#8f909a", error: "#ffb4ab" },
  green: { surface: "#f6fbf3", onSurface: "#181d17", muted: "#424940", primary: "#2b6a2e", onPrimary: "#ffffff", outline: "#c2c9bd", error: "#ba1a1a" },
};

const ROLE_TEXT = {
  ko: {
    title: "새 프로젝트",
    hint: "이름은 나중에 바꿀 수 있어요.",
    input: "디자인 시스템 정리",
    error: "같은 이름이 이미 있어요",
    create: "만들기",
    legend: "테마(값)",
    light: "라이트",
    dark: "다크",
    green: "초록 브랜드",
    live: (primary: string, surface: string, v: string) => `역할 이름은 그대로, 값만 바뀌었어요: primary = ${primary}, surface = ${surface}. 만들기 버튼 글자 대비 ${v}.`,
    note: "카본: 역할은 테마 사이에서 바뀌지 않고, 테마가 값을 정한다.",
  },
  en: {
    title: "New project",
    hint: "You can change the name later.",
    input: "Design system cleanup",
    error: "That name already exists",
    create: "Create",
    legend: "Theme (values)",
    light: "Light",
    dark: "Dark",
    green: "Green brand",
    live: (primary: string, surface: string, v: string) => `The role names stay the same; only the values changed: primary = ${primary}, surface = ${surface}. Create button text contrast ${v}.`,
    note: "Carbon: roles don't change between themes; the theme sets the values.",
  },
};

export function ColorRole({ locale = "ko" }: { locale?: Locale }) {
  const x = ROLE_TEXT[locale];
  const [t, setT] = useState<Theme>("light");
  const r = THEMES[t];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage} style={{ background: r.surface, color: r.onSurface, boxShadow: `inset 0 0 0 1px ${r.outline}` }}>
        <p className="text-base font-bold">{x.title}</p>
        <p className="mt-1 text-sm" style={{ color: r.muted }}>
          {x.hint}
        </p>
        <div className="mt-3 h-10 rounded-lg px-3 text-sm leading-10" style={{ boxShadow: `inset 0 0 0 1px ${r.outline}` }}>
          {x.input}
        </div>
        <p className="mt-1 text-xs font-semibold" style={{ color: r.error }}>
          {x.error}
        </p>
        <span className="mt-3 inline-flex h-10 items-center rounded-full px-5 text-sm font-bold" style={{ background: r.primary, color: r.onPrimary }}>
          {x.create}
        </span>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={t} options={[{ value: "light", label: x.light }, { value: "dark", label: x.dark }, { value: "green", label: x.green }]} onChange={setT} />
      </div>
      <Live className="mt-2">{x.live(r.primary, r.surface, verdict(r.onPrimary, r.primary, locale))}</Live>
      <code className={code}>{`--color-surface: ${r.surface};\n--color-on-surface: ${r.onSurface};\n--color-primary: ${r.primary};\n--color-on-primary: ${r.onPrimary};\n--color-outline: ${r.outline};\n--color-error: ${r.error};`}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 주색·보조색: 강조 정도에 따라 나눠 칠하기 ───────── */

const P = { primary: "#3a50c8", onPrimary: "#ffffff", secondary: "#dde1f9", onSecondary: "#171b2c", tertiary: "#8a3a6e", onTertiary: "#ffffff" };

const PRIMARY_TEXT = {
  ko: {
    inbox: "받은 편지함",
    unread: "✓ 안 읽음",
    starred: "별표",
    mail: "디자인 리뷰 일정",
    legend: "색 배정",
    split: "주·보조·3차로 나눔",
    allPrimary: "전부 주색",
    liveAll: "전부 주색이라 새 메일 쓰기 버튼, 필터, 배지가 똑같이 소리쳐요 — 무엇이 가장 중요한지 흐려졌어요.",
    liveSplit: "주색은 새 메일 쓰기(FAB) 하나, 보조색은 고른 필터 칩, 3차 색은 알림 배지 — 머티리얼 3의 예와 같아요.",
    note: "머티리얼 3: 주색은 가장 강조가 필요한 곳, 보조색은 강조가 덜 필요한 곳, 3차 색은 작지만 특별히 강조할 곳.",
  },
  en: {
    inbox: "Inbox",
    unread: "✓ Unread",
    starred: "Starred",
    mail: "Design review schedule",
    legend: "Color assignment",
    split: "Split into primary, secondary, tertiary",
    allPrimary: "All primary",
    liveAll: "With everything in primary, the compose button, filter, and badge all shout equally — what matters most is lost.",
    liveSplit: "Primary on the one compose button (FAB), secondary on the selected filter chip, tertiary on the notification badge — just like Material 3's example.",
    note: "Material 3: primary for the most emphasized parts, secondary for less emphasized parts, tertiary for small elements that need special emphasis.",
  },
};

export function PrimaryColor({ locale = "ko" }: { locale?: Locale }) {
  const t = PRIMARY_TEXT[locale];
  const [mode, setMode] = useState<"m3" | "all">("m3");
  const all = mode === "all";
  const fill = (k: "primary" | "secondary" | "tertiary"): CSSProperties => (all ? { background: P.primary, color: P.onPrimary } : k === "primary" ? { background: P.primary, color: P.onPrimary } : k === "secondary" ? { background: P.secondary, color: P.onSecondary } : { background: P.tertiary, color: P.onTertiary });
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} relative h-48 bg-[#fbf8ff] text-[#1b1b21]`}>
        <p className="text-sm font-bold">{t.inbox}</p>
        <div className="mt-2 flex gap-2">
          <span className="inline-flex h-8 items-center rounded-lg px-3 text-xs font-semibold" style={fill("secondary")}>
            {t.unread}
          </span>
          <span className="inline-flex h-8 items-center rounded-lg px-3 text-xs font-semibold shadow-[inset_0_0_0_1px_#767680]">{t.starred}</span>
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm">
          {t.mail}
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-xs font-bold" style={fill("tertiary")}>
            3
          </span>
        </p>
        <span className="absolute right-4 bottom-4 flex size-14 items-center justify-center rounded-2xl text-2xl font-bold" style={fill("primary")}>
          ✎
        </span>
      </div>
      <div className="mt-3">
        <Pills legend={t.legend} value={mode} options={[{ value: "m3", label: t.split }, { value: "all", label: t.allPrimary }]} onChange={setMode} />
      </div>
      <Live className="mt-2">{all ? t.liveAll : t.liveSplit}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 시맨틱 색: 성공·경고·오류·정보 ───────── */

type Sem = "success" | "warning" | "error" | "info";
const SEM: Record<Sem, { bg: string; fg: string; icon: string; title: string; body: string }> = {
  success: { bg: "#e6f4ea", fg: "#0d5c2a", icon: "✓", title: "저장했어요", body: "변경 내용이 모두 반영됐어요." },
  warning: { bg: "#fff4d6", fg: "#6b4a00", icon: "!", title: "확인이 필요해요", body: "저장하지 않은 내용이 있어요." },
  error: { bg: "#fde7e7", fg: "#a1121b", icon: "×", title: "저장하지 못했어요", body: "연결을 확인하고 다시 시도해 주세요." },
  info: { bg: "#e3f0fb", fg: "#0b4a7a", icon: "i", title: "새 기능", body: "이제 폴더를 공유할 수 있어요." },
};

const SEM_EN: Record<Sem, { title: string; body: string }> = {
  success: { title: "Saved", body: "All your changes have been applied." },
  warning: { title: "Needs your attention", body: "You have unsaved changes." },
  error: { title: "Couldn't save", body: "Check your connection and try again." },
  info: { title: "New feature", body: "You can now share folders." },
};
const SEM_TEXT = {
  ko: {
    legend: "상태",
    success: "성공",
    warning: "경고",
    error: "오류",
    info: "정보",
    hide: "아이콘·제목 숨기기 (색만 남기기)",
    liveOnly: "색만 남았어요 — 색을 구분하기 어려우면 성공인지 오류인지 알 수 없어요(색에만 의존하지 않기).",
    live: (title: string, v: string) => `${title}: 바탕과 글자 대비 ${v}. 아이콘과 제목이 뜻을 함께 전해요.`,
    note: "플루언트: 시맨틱 색은 중요한 메시지에만, 장식에는 쓰지 않는다. 다른 표시와 짝지어 일관되게.",
  },
  en: {
    legend: "Status",
    success: "Success",
    warning: "Warning",
    error: "Error",
    info: "Info",
    hide: "Hide icon and title (color only)",
    liveOnly: "Only color is left — if you can't tell colors apart, you can't tell success from error (don't rely on color alone).",
    live: (title: string, v: string) => `${title}: background and text contrast ${v}. The icon and title carry the meaning too.`,
    note: "Fluent: use semantic colors only for important messages, not for decoration. Pair them with other cues, consistently.",
  },
};

export function SemanticColor({ locale = "ko" }: { locale?: Locale }) {
  const x = SEM_TEXT[locale];
  const [k, setK] = useState<Sem>("success");
  const [colorOnly, setColorOnly] = useState(false);
  const s = locale === "en" ? { ...SEM[k], ...SEM_EN[k] } : SEM[k];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="rounded-xl bg-white p-4">
        <div className="flex gap-3 rounded-lg p-3" style={{ background: s.bg, color: s.fg, boxShadow: `inset 4px 0 0 ${s.fg}` }}>
          {!colorOnly && <span className="flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-black" style={{ background: s.fg, color: s.bg }}>{s.icon}</span>}
          <div>
            {!colorOnly && <p className="text-sm font-bold">{s.title}</p>}
            <p className="text-sm">{s.body}</p>
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.legend} value={k} options={[{ value: "success", label: x.success }, { value: "warning", label: x.warning }, { value: "error", label: x.error }, { value: "info", label: x.info }]} onChange={setK} />
        <Check label={x.hide} checked={colorOnly} onChange={setColorOnly} />
      </div>
      <Live className="mt-1">
        {colorOnly ? x.liveOnly : x.live(s.title, verdict(s.fg, s.bg, locale))}
      </Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 브랜드 색: 작은 곳에 vs 넓은 면에 ───────── */

const BRAND = "#5b3df5";

const BRAND_TEXT = {
  ko: {
    name: "모아 노트",
    notes: "노트",
    share: "공유",
    tagline: "회의록 정리를 30초 만에.",
    cta: "무료로 시작하기",
    terms: "가입하면 이용 약관에 동의하게 돼요.",
    legend: "브랜드 색을 칠한 곳",
    small: "버튼·선택 표시만",
    wide: "넓은 면 전체",
    liveWide: "화면 전체가 보라라 정작 시작 버튼이 덜 튀어요 — 플루언트: 넓은 면에 쓰면 위계가 흐려진다.",
    liveSmall: (r: string) => `로고·선택된 탭 밑줄·시작 버튼에만 브랜드 색 — 흰 글자 대비 ${r}.`,
  },
  en: {
    name: "Moa Notes",
    notes: "Notes",
    share: "Share",
    tagline: "Tidy up meeting notes in 30 seconds.",
    cta: "Start for free",
    terms: "By signing up, you agree to the Terms of Service.",
    legend: "Where the brand color goes",
    small: "Buttons and selection only",
    wide: "Large surfaces",
    liveWide: "With the whole screen purple, the start button stands out less — Fluent: using it on large surfaces blurs the hierarchy.",
    liveSmall: (r: string) => `Brand color only on the logo, selected tab underline, and start button — white text contrast ${r}.`,
  },
};

export function BrandColor({ locale = "ko" }: { locale?: Locale }) {
  const t = BRAND_TEXT[locale];
  const [wide, setWide] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="overflow-hidden rounded-xl text-sm" style={{ background: wide ? BRAND : "#ffffff", color: wide ? "#ffffff" : "#1d1d1f", boxShadow: "inset 0 0 0 1px #e2e2e7" }}>
        <div className="flex items-center gap-2 px-4 py-3 font-bold" style={{ borderBottom: `1px solid ${wide ? "rgb(255 255 255 / 0.3)" : "#e2e2e7"}` }}>
          <span className="size-4 rounded" style={{ background: wide ? "#ffffff" : BRAND }} />
          {t.name}
          <span className="ml-auto flex gap-3 font-semibold">
            <span style={{ boxShadow: `inset 0 -2px 0 ${wide ? "#ffffff" : BRAND}` }}>{t.notes}</span>
            <span className="opacity-80">{t.share}</span>
          </span>
        </div>
        <div className="p-4">
          <p>{t.tagline}</p>
          <span className="mt-3 inline-flex h-10 items-center rounded-lg px-4 font-bold" style={{ background: wide ? "#ffffff" : BRAND, color: wide ? BRAND : "#ffffff" }}>
            {t.cta}
          </span>
          <p className="mt-2 text-xs" style={{ color: wide ? "#ffffff" : "#5f5f66" }}>
            {t.terms}
          </p>
        </div>
      </div>
      <div className="mt-3">
        <Pills legend={t.legend} value={wide ? "wide" : "small"} options={[{ value: "small", label: t.small }, { value: "wide", label: t.wide }]} onChange={(v) => setWide(v === "wide")} />
      </div>
      <Live className="mt-2">{wide ? t.liveWide : t.liveSmall(verdict("#ffffff", BRAND, locale))}</Live>
    </div>
  );
}

/* ───────── 강조색: 출처마다 칠하는 곳이 다르다 ───────── */

type AccentSrc = "nng" | "apple" | "atlassian" | "css";
const ACC = "#c2410c";
const ACCENT_TEXT = {
  ko: {
    src: {
      nng: "NN/g·IxDF: 60-30-10의 10% — 가장 눈에 띄어야 할 주 CTA에만.",
      apple: "애플 HIG 앱 강조색: 버튼, 고른 항목 강조, 사이드바 아이콘에.",
      atlassian: "애틀래시안 accent: 뜻이 없는 구분용 색 — 라벨끼리 색을 바꿔도 뜻이 같아요. 의미 있는 곳엔 쓰지 않아요.",
      css: "CSS accent-color: 체크박스·라디오·범위 입력·진행 막대 같은 브라우저 폼 컨트롤만 칠해요(MDN).",
    } as Record<AccentSrc, string>,
    design: "디자인",
    dev: "개발",
    selected: "● 고른 항목",
    notify: "알림 받기",
    subscribe: "구독하기",
    later: "나중에",
    label: "누구의 '강조색'?",
    apple: "애플 앱 강조색",
    atlassian: "애틀래시안 accent",
    note: (r: string) => `같은 ‘강조색’이라도 칠하는 곳이 달라요 — 말할 때는 칠할 자리를 함께. 주황 위 흰 글자 대비 ${r}.`,
  },
  en: {
    src: {
      nng: "NN/g · IxDF: the 10% of 60-30-10 — only on the main CTA that must stand out most.",
      apple: "Apple HIG app accent color: on buttons, selected-item highlights, and sidebar icons.",
      atlassian: "Atlassian accent: a meaning-free color for telling things apart — swapping colors between labels keeps the meaning. Not used where color carries meaning.",
      css: "CSS accent-color: colors only browser form controls like checkboxes, radios, range inputs, and progress bars (MDN).",
    } as Record<AccentSrc, string>,
    design: "Design",
    dev: "Dev",
    selected: "● Selected item",
    notify: "Get notifications",
    subscribe: "Subscribe",
    later: "Later",
    label: "Whose 'accent color'?",
    apple: "Apple app accent color",
    atlassian: "Atlassian accent",
    note: (r: string) => `The same ‘accent color’ goes in different places — so name where it goes when you say it. White text on orange contrast ${r}.`,
  },
};

export function AccentColor({ locale = "ko" }: { locale?: Locale }) {
  const t = ACCENT_TEXT[locale];
  const [src, setSrc] = useState<AccentSrc>("nng");
  const on = (k: AccentSrc) => src === k;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="rounded-xl bg-white p-4 text-sm text-[#1d1d1f]">
        <div aria-hidden="true" className="flex items-center gap-2">
          <span className="rounded px-2 py-0.5 text-xs font-bold" style={on("atlassian") ? { background: "#fde68a", color: "#713f12" } : { background: "#ececf0" }}>
            {t.design}
          </span>
          <span className="rounded px-2 py-0.5 text-xs font-bold" style={on("atlassian") ? { background: "#bfdbfe", color: "#1e3a8a" } : { background: "#ececf0" }}>
            {t.dev}
          </span>
          <span className="ml-auto rounded-md px-2 py-1 text-xs font-semibold" style={on("apple") ? { background: ACC, color: "#ffffff" } : { background: "#ececf0" }}>
            {t.selected}
          </span>
        </div>
        <label className="mt-3 flex items-center gap-2">
          <input type="checkbox" defaultChecked className="size-5" style={{ accentColor: on("css") ? ACC : "auto" }} />
          {t.notify}
        </label>
        <div aria-hidden="true" className="mt-3 flex gap-2">
          <span className="inline-flex h-10 items-center rounded-lg px-4 font-bold" style={on("nng") || on("apple") ? { background: ACC, color: "#ffffff" } : { background: "#ececf0" }}>
            {t.subscribe}
          </span>
          <span className="inline-flex h-10 items-center rounded-lg px-4 font-semibold" style={on("apple") ? { color: ACC, boxShadow: `inset 0 0 0 1px ${ACC}` } : { boxShadow: "inset 0 0 0 1px #c4c6d0" }}>
            {t.later}
          </span>
        </div>
      </div>
      <div className="mt-3">
        <Pick label={t.label} value={src} options={[{ value: "nng", label: "NN/g·IxDF (10%)" }, { value: "apple", label: t.apple }, { value: "atlassian", label: t.atlassian }, { value: "css", label: "CSS accent-color" }]} onChange={setSrc} />
      </div>
      <Live className="mt-2">{t.src[src]}</Live>
      <p className={note}>{t.note(verdict("#ffffff", ACC, locale))}</p>
    </div>
  );
}

/* ───────── 중립색: 회색 단계와 대비 ───────── */

const GRAYS = ["#f5f5f6", "#e4e4e7", "#d4d4d8", "#a1a1aa", "#8a8a93", "#71717a", "#52525b", "#3f3f46", "#27272a", "#18181b"];

const NEUTRAL_TEXT = {
  ko: {
    title: "주간 회의록",
    meta: "마지막 수정 3시간 전 · 김하늘",
    range: "보조 글자 회색 단계 (밝음 1 → 어둠 10)",
    note: "플루언트: 중립 팔레트는 표면·글자·배치 요소에 쓰는 검정·흰색·회색. 연한 회색 글자는 대비가 모자라기 쉬워요.",
  },
  en: {
    title: "Weekly meeting notes",
    meta: "Edited 3 hours ago · Hana Kim",
    range: "Secondary text gray step (light 1 → dark 10)",
    note: "Fluent: the neutral palette is the black, white and grays used on surfaces, text and layout elements. Light gray text easily falls short on contrast.",
  },
};

export function NeutralColor({ locale = "ko" }: { locale?: Locale }) {
  const x = NEUTRAL_TEXT[locale];
  const [step, setStep] = useState(4);
  const fg = GRAYS[step];
  const r = contrastRatio(fg, "#ffffff");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="rounded-xl bg-white p-4">
        <div className="rounded-lg p-3" style={{ boxShadow: `inset 0 0 0 1px ${GRAYS[1]}` }}>
          <p className="text-sm font-bold text-[#18181b]">{x.title}</p>
          <p className="mt-1 text-sm" style={{ color: fg }}>
            {x.meta}
          </p>
        </div>
        <div className="mt-3 flex gap-1">
          {GRAYS.map((g, i) => (
            <span key={g} className={`h-6 flex-1 rounded ${i === step ? "outline-2 outline-offset-2 outline-[#18181b]" : ""}`} style={{ background: g, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.08)" }} />
          ))}
        </div>
      </div>
      <div className="mt-3">
        <Range label={x.range} value={step + 1} min={1} max={10} onChange={(v) => setStep(v - 1)} />
      </div>
      {locale === "en" ? (
        <Live className="mt-1">
          Secondary text {fg} on white: {verdict(fg, "#ffffff", locale)}
          {r < 4.5 ? " — move up to a darker step." : "."}
        </Live>
      ) : (
        <Live className="mt-1">
          보조 글자 {fg}, 흰 바탕과 {verdict(fg, "#ffffff")}
          {r < 4.5 ? " — 더 진한 단계로 올려야 해요." : "."}
        </Live>
      )}
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 색 팔레트: 한 색조의 10단계 ───────── */

const PAL_HUES = { blue: 220, green: 145, red: 5 } as const;
const PAL_L = [96, 90, 80, 68, 56, 46, 38, 30, 22, 15];
const PAL_NAMES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

const PALETTE_TEXT = {
  ko: {
    legend: "색 무리(색조)",
    blue: "파랑",
    green: "초록",
    red: "빨강",
    live: (name: number, hex: string) => `흰 바탕 위에서 4.5:1을 처음 넘는 단계는 ${name}(${hex})예요 — 그보다 진한 단계는 흰 바탕 위 글자로, 연한 단계는 바탕으로 써요.`,
    note: "GOV.UK: 색 묶음마다 기본 색과 틴트(밝은 변형)·셰이드(어두운 변형). NN/g: 핵심 색은 세 가지로 제한.",
  },
  en: {
    legend: "Color family (hue)",
    blue: "Blue",
    green: "Green",
    red: "Red",
    live: (name: number, hex: string) => `The first step to pass 4.5:1 on white is ${name} (${hex}) — use darker steps for text on white and lighter steps for backgrounds.`,
    note: "GOV.UK: each color group has a base color plus tints (lighter variants) and shades (darker variants). NN/g: limit core colors to three.",
  },
};

export function ColorPalette({ locale = "ko" }: { locale?: Locale }) {
  const x = PALETTE_TEXT[locale];
  const [hue, setHue] = useState<keyof typeof PAL_HUES>("blue");
  const ramp = PAL_L.map((l) => hslHex(PAL_HUES[hue], 70, l));
  const first = ramp.findIndex((c) => contrastRatio(c, "#ffffff") >= 4.5);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="grid grid-cols-5 gap-2 rounded-xl bg-white p-3">
        {ramp.map((c, i) => (
          <span key={c + i} className="flex flex-col items-center gap-1">
            <span className={`block h-10 w-full rounded-md ${i === first ? "outline-2 outline-offset-2 outline-[#18181b]" : ""}`} style={{ background: c, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.08)" }} />
            <span className="text-xs font-semibold text-[#3f3f46] tabular-nums">{PAL_NAMES[i]}</span>
          </span>
        ))}
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={hue} options={[{ value: "blue", label: x.blue }, { value: "green", label: x.green }, { value: "red", label: x.red }]} onChange={setHue} />
      </div>
      <Live className="mt-2">{x.live(PAL_NAMES[first], ramp[first])}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 표면: 층을 쌓으면 한 단계씩 ───────── */

const CARBON = { light: ["#ffffff", "#f4f4f4", "#ffffff", "#f4f4f4"], dark: ["#161616", "#262626", "#393939", "#525252"] };

const SURFACE_COLOR_TEXT = {
  ko: {
    names: ["바탕", "카드", "카드 안 칸", "칸 안 메뉴"],
    theme: "테마",
    light: "라이트(White)",
    dark: "다크(Gray 100)",
    layers: "쌓은 층",
    liveLight: "라이트: 층마다 White와 Gray 10을 번갈아 써요(카본).",
    liveDark: "다크: 층이 하나 더해질 때마다 한 단계 밝아져요(카본) — 위에 올라온 면일수록 밝게.",
  },
  en: {
    names: ["Background", "Card", "Field in card", "Menu in field"],
    theme: "Theme",
    light: "Light (White)",
    dark: "Dark (Gray 100)",
    layers: "Stacked layers",
    liveLight: "Light: layers alternate between White and Gray 10 (Carbon).",
    liveDark: "Dark: each added layer gets one step lighter (Carbon) — the higher the surface, the lighter it is.",
  },
};

export function SurfaceColor({ locale = "ko" }: { locale?: Locale }) {
  const x = SURFACE_COLOR_TEXT[locale];
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [n, setN] = useState(3);
  const c = CARBON[mode];
  const ink = mode === "light" ? "#161616" : "#f4f4f4";
  const names = x.names;
  const box = (i: number): ReactNode =>
    i > n ? null : (
      <div className="rounded-lg p-2 pt-1 text-xs font-semibold" style={{ background: c[i], color: ink, boxShadow: mode === "light" ? "inset 0 0 0 1px #e0e0e0" : "none" }}>
        {names[i]} {c[i]}
        {i < n && <div className="mt-1">{box(i + 1)}</div>}
      </div>
    );
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true">{box(0)}</div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.theme} value={mode} options={[{ value: "light", label: x.light }, { value: "dark", label: x.dark }]} onChange={setMode} />
        <Range label={x.layers} value={n} min={0} max={3} onChange={setN} />
      </div>
      <Live className="mt-1">{mode === "light" ? x.liveLight : x.liveDark}</Live>
    </div>
  );
}

/* ───────── 인버스 색: 주변과 반대 밝기 ───────── */

const INVERSE_TEXT = {
  ko: {
    files: "파일 목록",
    download: "내려받기",
    screen: "화면",
    light: "라이트",
    dark: "다크",
    check: "툴팁에 인버스 색",
    on: (v: string) => `툴팁이 주변과 반대 밝기라 바로 떠 보여요 — 글자 대비 ${v}.`,
    off: "툴팁이 주변과 같은 계열이라 화면에 묻혀요.",
    note: "카본: 밝은 화면의 어두운 툴팁 같은 ‘고대비 순간’을 인버스 토큰으로 테마에 넣어 둔다.",
  },
  en: {
    files: "Files",
    download: "Download",
    screen: "Screen",
    light: "Light",
    dark: "Dark",
    check: "Inverse color on the tooltip",
    on: (v: string) => `The tooltip has the opposite lightness to its surroundings, so it stands out right away — text contrast ${v}.`,
    off: "The tooltip is in the same family as its surroundings, so it blends into the screen.",
    note: "Carbon: 'high contrast moments' like a dark tooltip on a light screen are built into the theme as inverse tokens.",
  },
};

export function InverseColor({ locale = "ko" }: { locale?: Locale }) {
  const x = INVERSE_TEXT[locale];
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [inverse, setInverse] = useState(true);
  const page = mode === "light" ? { bg: "#ffffff", fg: "#1b1b1f" } : { bg: "#1b1b1f", fg: "#e4e1e6" };
  const inv = mode === "light" ? { bg: "#303034", fg: "#f2eff4" } : { bg: "#e4e1e6", fg: "#303034" };
  const tip = inverse ? inv : { bg: mode === "light" ? "#f4f4f6" : "#26262b", fg: page.fg };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="relative h-40 rounded-xl p-4" style={{ background: page.bg, color: page.fg, boxShadow: "inset 0 0 0 1px #8f909a55" }}>
        <p className="text-sm font-bold">{x.files}</p>
        <span className="mt-3 inline-flex size-10 items-center justify-center rounded-full text-lg" style={{ boxShadow: `inset 0 0 0 1px ${page.fg}55` }}>
          ⤓
        </span>
        <span className="absolute top-[4.6rem] left-16 rounded-md px-3 py-2 text-sm font-semibold" style={{ background: tip.bg, color: tip.fg }}>
          {x.download}
        </span>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.screen} value={mode} options={[{ value: "light", label: x.light }, { value: "dark", label: x.dark }]} onChange={setMode} />
        <Check label={x.check} checked={inverse} onChange={setInverse} />
      </div>
      <Live className="mt-1">{inverse ? x.on(verdict(inv.fg, inv.bg, locale)) : x.off}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 상호작용 상태 색 ───────── */

type St = "rest" | "hover" | "pressed" | "selected" | "focus" | "disabled";
const ST_BG: Record<St, string> = { rest: "#3a50c8", hover: "#2f42a8", pressed: "#22328a", selected: "#22328a", focus: "#3a50c8", disabled: "#c6c6cc" };
const ST_TEXT: Record<St, string> = {
  rest: "기본: 가장 밝은 상태.",
  hover: "호버: 한 단계 어둡게(플루언트: 조작할수록 어두워진다).",
  pressed: "누름: 두 단계 어둡게(카본: active는 두 단계 차이).",
  selected: "고름: 가장 어둡게 + ✓ — 조작이 끝나도 남아요. 색만이 아니라 체크로도 알려요(애틀래시안).",
  focus: "초점: 색은 그대로, 2px 고리를 따로 그려요(플루언트·애틀래시안).",
  disabled: "비활성: 회색으로 흐리게 — 누를 수 없어요(카본: 늘 회색 계열).",
};

const ST_TEXT_EN: Record<St, string> = {
  rest: "Rest: the lightest state.",
  hover: "Hover: one step darker (Fluent: it gets darker the more you interact).",
  pressed: "Pressed: two steps darker (Carbon: active is a two-step difference).",
  selected: "Selected: darkest + ✓ — it stays after the interaction ends. It's shown with a check, not just color (Atlassian).",
  focus: "Focus: color unchanged, with a separate 2px ring (Fluent, Atlassian).",
  disabled: "Disabled: faded to gray — it can't be pressed (Carbon: always in grays).",
};

const STATE_TEXT = {
  ko: {
    states: ST_TEXT,
    following: "✓ 팔로잉",
    follow: "팔로우",
    label: "상태",
    names: { rest: "기본", hover: "호버", pressed: "누름", selected: "고름", focus: "초점", disabled: "비활성" },
    tryIt: "직접 해 보기:",
    button: "올리고 눌러 보세요",
    note: "머티리얼 3는 같은 색 막을 덮어요: 호버 +8%, 초점 +10%, 누름 +10%, 끌기 +16% 불투명도.",
  },
  en: {
    states: ST_TEXT_EN,
    following: "✓ Following",
    follow: "Follow",
    label: "State",
    names: { rest: "Rest", hover: "Hover", pressed: "Pressed", selected: "Selected", focus: "Focus", disabled: "Disabled" },
    tryIt: "Try it yourself:",
    button: "Hover and press me",
    note: "Material 3 lays a same-color layer on top: hover +8%, focus +10%, pressed +10%, dragged +16% opacity.",
  },
};

export function InteractionStateColor({ locale = "ko" }: { locale?: Locale }) {
  const x = STATE_TEXT[locale];
  const [s, setS] = useState<St>("rest");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-28 items-center justify-center rounded-xl bg-white">
        <span
          className="inline-flex h-11 items-center rounded-lg px-5 text-sm font-bold"
          style={{ background: ST_BG[s], color: s === "disabled" ? "#5d5e66" : "#ffffff", outline: s === "focus" ? "2px solid #1b1b1f" : "none", outlineOffset: 2 }}
        >
          {s === "selected" ? x.following : x.follow}
        </span>
      </div>
      <div className="mt-3">
        <Pick label={x.label} value={s} options={(["rest", "hover", "pressed", "selected", "focus", "disabled"] as const).map((v) => ({ value: v, label: x.names[v] }))} onChange={setS} />
      </div>
      <Live className="mt-2">{x.states[s]}</Live>
      <p className="mt-2 text-sm font-semibold">{x.tryIt}</p>
      <button type="button" className="mt-1 h-11 rounded-lg bg-[#3a50c8] px-5 text-sm font-bold text-white hover:bg-[#2f42a8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:bg-[#22328a]">
        {x.button}
      </button>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 불투명도: 요소 전체 vs 배경만 ───────── */

const OPACITY_TEXT = {
  ko: {
    title: "봄맞이 할인",
    sub: "오늘 자정까지 30%",
    legend: "투명하게 하는 법",
    alpha: "배경만 (알파)",
    opacity: "요소 전체 (opacity)",
    range: "불투명도",
    liveOpacity: (a: number) => `opacity ${a / 100}: 카드와 글자가 함께 ${a < 100 ? "흐려져요" : "또렷해요"}${a === 0 ? " — 보이지 않아도 포인터 이벤트를 받고, 탭 순서에 있으면 초점도 받아요(MDN)" : ""}.`,
    liveAlpha: (a: number) => `배경만 ${a}% — 글자는 그대로 진해요${a < 50 ? ". 바탕이 많이 비쳐 글자 뒤가 복잡해졌어요" : ""}.`,
    note: "USWDS 불투명도 토큰은 10% 단위. MDN: opacity는 글자·자식까지 요소 전체에 적용된다.",
  },
  en: {
    title: "Spring sale",
    sub: "30% off until midnight tonight",
    legend: "How to make it transparent",
    alpha: "Background only (alpha)",
    opacity: "Whole element (opacity)",
    range: "Opacity",
    liveOpacity: (a: number) => `opacity ${a / 100}: the card and its text ${a < 100 ? "fade together" : "are crisp"}${a === 0 ? " — even when invisible it still receives pointer events, and gets focus if it's in the tab order (MDN)" : ""}.`,
    liveAlpha: (a: number) => `Background only at ${a}% — the text stays fully dark${a < 50 ? ". A lot of the backdrop shows through, so the area behind the text got busy" : ""}.`,
    note: "USWDS opacity tokens come in 10% steps. MDN: opacity applies to the whole element, including text and children.",
  },
};

export function Opacity({ locale = "ko" }: { locale?: Locale }) {
  const x = OPACITY_TEXT[locale];
  const [a, setA] = useState(60);
  const [how, setHow] = useState<"opacity" | "alpha">("alpha");
  const style: CSSProperties = how === "opacity" ? { background: "#ffffff", opacity: a / 100 } : { background: `rgb(255 255 255 / ${a}%)` };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="relative h-44 overflow-hidden rounded-xl bg-[linear-gradient(135deg,#ff5d8f,#3a86ff_55%,#8338ec)]">
        <span className="absolute top-3 left-4 text-4xl font-black text-white/80">SALE</span>
        <div className="absolute inset-x-6 bottom-5 rounded-xl p-3 text-[#1d1d1f]" style={style}>
          <p className="text-sm font-bold">{x.title}</p>
          <p className="text-sm">{x.sub}</p>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.legend} value={how} options={[{ value: "alpha", label: x.alpha }, { value: "opacity", label: x.opacity }]} onChange={setHow} />
        <Range label={x.range} value={a} min={0} max={100} step={10} unit="%" onChange={setA} />
      </div>
      <Live className="mt-1">
        {how === "opacity" ? x.liveOpacity(a) : x.liveAlpha(a)}
      </Live>
      <code className={code}>{how === "opacity" ? `opacity: ${a / 100};` : `background: rgb(255 255 255 / ${a}%);`}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 배색: 색상환 위 관계 ───────── */

type Harmony = "analogous" | "complementary" | "split" | "triadic" | "mono";
const HARMONY: Record<Harmony, { offsets: number[]; text: string }> = {
  analogous: { offsets: [-30, 0, 30], text: "유사색: 색상환에서 이웃한 색 — 대비가 낮아 차분해요." },
  complementary: { offsets: [0, 180], text: "보색: 맞은편 색(색조 ± 180) — 대비가 높아 눈에 띄어요." },
  split: { offsets: [0, 150, 210], text: "분할 보색: 보색 양옆의 두 색 — 보색 대비를 조금 누그러뜨려요." },
  triadic: { offsets: [0, 120, 240], text: "삼각: 120도씩 떨어진 세 색." },
  mono: { offsets: [0, 0, 0], text: "단색: 한 색조의 밝고 어두운 변형 — 가장 만들고 쓰기 쉬워요(NN/g)." },
};

const HARMONY_TEXT = {
  ko: {
    text: { analogous: HARMONY.analogous.text, complementary: HARMONY.complementary.text, split: HARMONY.split.text, triadic: HARMONY.triadic.text, mono: HARMONY.mono.text },
    names: { analogous: "유사색", complementary: "보색", split: "분할 보색", triadic: "삼각", mono: "단색" },
    pick: "배색",
    base: "기준 색조",
    hue: " 색조: ",
    one: (h: number) => `${h}° 하나`,
  },
  en: {
    text: {
      analogous: "Analogous: neighbors on the color wheel — low contrast, calm.",
      complementary: "Complementary: the opposite color (hue ± 180) — high contrast, stands out.",
      split: "Split complementary: the two colors beside the complement — softens complementary contrast a little.",
      triadic: "Triadic: three colors 120 degrees apart.",
      mono: "Monochromatic: lighter and darker variants of one hue — the easiest to build and use (NN/g).",
    },
    names: { analogous: "Analogous", complementary: "Complementary", split: "Split complementary", triadic: "Triadic", mono: "Monochromatic" },
    pick: "Harmony",
    base: "Base hue",
    hue: " Hues: ",
    one: (h: number) => `${h}° only`,
  },
};

export function ColorHarmony({ locale = "ko" }: { locale?: Locale }) {
  const tx = HARMONY_TEXT[locale];
  const [h, setH] = useState(220);
  const [k, setK] = useState<Harmony>("complementary");
  const hues = HARMONY[k].offsets.map((o) => wrapHue(h + o));
  const colors = k === "mono" ? [hslHex(h, 70, 30), hslHex(h, 70, 50), hslHex(h, 70, 80)] : hues.map((x) => hslHex(x, 70, 50));
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex items-center gap-5 rounded-xl bg-white p-4">
        <div className="relative size-28 shrink-0 rounded-full" style={{ background: "conic-gradient(from 90deg, hsl(0 70% 50%), hsl(60 70% 50%), hsl(120 70% 50%), hsl(180 70% 50%), hsl(240 70% 50%), hsl(300 70% 50%), hsl(360 70% 50%))" }}>
          <span className="absolute inset-7 rounded-full bg-white" />
          {hues.map((x, i) => (
            <span key={i} className="absolute top-1/2 left-1/2 size-4 rounded-full border-2 border-white shadow-[0_0_0_1px_#1d1d1f]" style={{ background: colors[i], transform: `rotate(${x}deg) translate(46px) rotate(-${x}deg) translate(-50%, -50%)` }} />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {colors.map((c, i) => (
            <span key={i} className="flex flex-col items-center gap-1">
              <span className="block size-10 rounded-lg" style={{ background: c }} />
              <span className="font-mono text-xs text-[#3f3f46]">{c}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <Pick label={tx.pick} value={k} options={[{ value: "analogous", label: tx.names.analogous }, { value: "complementary", label: tx.names.complementary }, { value: "split", label: tx.names.split }, { value: "triadic", label: tx.names.triadic }, { value: "mono", label: tx.names.mono }]} onChange={setK} />
        <Range label={tx.base} value={h} min={0} max={359} unit="°" onChange={setH} />
      </div>
      <Live className="mt-1">
        {tx.text[k]}{tx.hue}{k === "mono" ? tx.one(h) : hues.map((x) => `${x}°`).join(", ")}.
      </Live>
    </div>
  );
}

/* ───────── 60-30-10 법칙 ───────── */

/** 주된 색·보조색 비율(%)로 세 칸 너비를 정한다 — 합이 100을 넘지 않게 자르고, 남는 몫이 강조색 */
export function split603010(main: number, sub: number) {
  const m = Math.min(100, Math.max(0, main));
  const s = Math.min(100 - m, Math.max(0, sub));
  return { main: m, sub: s, accent: 100 - m - s };
}

const RULE_TEXT = {
  ko: {
    tooWide: "강조색이 너무 넓어 무엇이 중요한지 흐려졌어요.",
    none: "강조색 자리가 없어 CTA가 눈에 띄지 않아요.",
    busy: "주된 색이 적어 화면이 알록달록하고 어지러워요.",
    good: "60-30-10에 가까워요 — 바탕이 차분하고 CTA만 튀어요.",
    main: "주된 색",
    sub: "보조",
    accent: "강조",
    cta: "시작하기",
    mainRange: "주된 색(바탕)",
    subRange: "보조색",
    live: (a: number, look: string) => `강조색 ${a}%. ${look}`,
    note: "NN/g: 주된 색·보조색은 보통 비교적 중립적, 강조색은 가장 눈에 띄어야 할 것(주 CTA)에. 애플 뉴스 예도 ‘대략(roughly)’ 60-30-10.",
  },
  en: {
    tooWide: "The accent covers too much, so what matters is lost.",
    none: "There's no room for an accent, so the CTA doesn't stand out.",
    busy: "With too little dominant color, the screen looks busy and cluttered.",
    good: "Close to 60-30-10 — a calm background with only the CTA popping.",
    main: "Dominant",
    sub: "Secondary",
    accent: "Accent",
    cta: "Get started",
    mainRange: "Dominant color (background)",
    subRange: "Secondary color",
    live: (a: number, look: string) => `Accent ${a}%. ${look}`,
    note: "NN/g: the dominant and secondary colors are usually fairly neutral, and the accent goes on what must stand out most (the main CTA). Apple News's example is also ‘roughly’ 60-30-10.",
  },
};

export function Rule603010({ locale = "ko" }: { locale?: Locale }) {
  const t = RULE_TEXT[locale];
  const [main, setMain] = useState(60);
  const [sub, setSub] = useState(30);
  const w = split603010(main, sub);
  const accent = w.accent;
  const look = accent > 20 ? t.tooWide : accent === 0 ? t.none : main < 50 ? t.busy : t.good;
  // 칸 너비 = 비율 그대로(여백은 칸 안쪽 글자에만), 0%인 칸은 그리지 않는다
  const band = "h-full shrink-0 overflow-hidden whitespace-nowrap";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" data-bars className="flex h-44 overflow-hidden rounded-xl text-xs font-bold">
        {w.main > 0 && (
          <div data-band="main" className={`${band} bg-[#f4f4f6] text-[#1d1d1f]`} style={{ width: `${w.main}%` }}>
            <div className="flex h-full flex-col justify-between p-3">
              <span>{t.main} {w.main}%</span>
              {accent > 0 && (
                <span className="inline-flex h-9 w-fit items-center rounded-lg px-3 text-white" style={{ background: "#c2410c" }}>
                  {t.cta}
                </span>
              )}
            </div>
          </div>
        )}
        {w.sub > 0 && (
          <div data-band="sub" className={`${band} bg-[#1e3a5f] text-white`} style={{ width: `${w.sub}%` }}>
            <span className="block p-3">{t.sub} {w.sub}%</span>
          </div>
        )}
        {accent > 0 && (
          <div data-band="accent" className={`${band} bg-[#c2410c] text-white`} style={{ width: `${accent}%` }}>
            <span className="block p-3">{accent >= 8 ? `${t.accent} ${accent}%` : ""}</span>
          </div>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <Range label={t.mainRange} value={main} min={30} max={80} step={5} unit="%" onChange={(v) => { setMain(v); if (v + sub > 100) setSub(100 - v); }} />
        <Range label={t.subRange} value={sub} min={0} max={100 - main} step={5} unit="%" onChange={setSub} />
      </div>
      <Live className="mt-1">{t.live(accent, look)}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── HSL: 세 손잡이 ───────── */

const HSL_TEXT = {
  ko: {
    gray: "회색",
    white: "흰색",
    black: "검정",
    label: "버튼 글자",
    h: "H 색조",
    s: "S 채도",
    l: "L 명도",
    live: (hex: string, w: string, b: string) => `${hex} — 흰 글자 ${w}, 검정 글자 ${b}.`,
    sZero: " 채도 0%라 회색이에요.",
    lFull: " 명도 100%는 늘 흰색.",
    note: "web.dev: 색조는 색상환 0~360도, 채도 0%면 회색, 명도 100%면 늘 흰색. 이 사전의 설명: 같은 명도라도 색조마다 보이는 밝기가 달라 대비는 따로 재요.",
  },
  en: {
    gray: "Gray",
    white: "White",
    black: "Black",
    label: "Button text",
    h: "H Hue",
    s: "S Saturation",
    l: "L Lightness",
    live: (hex: string, w: string, b: string) => `${hex} — white text ${w}, black text ${b}.`,
    sZero: " At 0% saturation it's gray.",
    lFull: " 100% lightness is always white.",
    note: "web.dev: hue is 0–360 degrees on the color wheel, 0% saturation is gray, and 100% lightness is always white. This dictionary's note: even at the same lightness, perceived brightness differs by hue, so measure contrast separately.",
  },
};

export function Hsl({ locale = "ko" }: { locale?: Locale }) {
  const x = HSL_TEXT[locale];
  const [h, setH] = useState(220);
  const [s, setS] = useState(80);
  const [l, setL] = useState(50);
  const hex = hslHex(h, s, l);
  const white = contrastRatio("#ffffff", hex);
  const black = contrastRatio("#000000", hex);
  const best = white >= black ? "#ffffff" : "#000000";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-28 items-center justify-center rounded-xl text-lg font-bold" style={{ background: hex, color: best, boxShadow: "inset 0 0 0 1px rgb(0 0 0 / 0.1)" }}>
        {s === 0 ? x.gray : l === 100 ? x.white : l === 0 ? x.black : x.label}
      </div>
      <div className="mt-3 space-y-1">
        <Range label={x.h} value={h} min={0} max={360} unit="°" onChange={setH} />
        <Range label={x.s} value={s} min={0} max={100} unit="%" onChange={setS} />
        <Range label={x.l} value={l} min={0} max={100} unit="%" onChange={setL} />
      </div>
      <Live className="mt-1">
        {x.live(hex, ratioText(white), ratioText(black))}{s === 0 ? x.sZero : ""}{l === 100 ? x.lFull : ""}
      </Live>
      <code className={code}>{`color: hsl(${h} ${s}% ${l}%);  /* = ${hex} */`}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 그라디언트: 세 종류 ───────── */

type Grad = "linear" | "radial" | "conic";

const GRAD_TEXT = {
  ko: {
    desc: { linear: "선형: 가상의 선을 따라 색이 바뀌어요(각도로 방향).", radial: "원형: 가운데 한 점에서 밖으로 퍼져요.", conic: "원뿔: 가운데 점을 둘러 원을 돌며 바뀌어요." },
    title: "새 시즌 시작",
    sub: "지금 둘러보세요",
    legend: "종류",
    linear: "선형",
    radial: "원형",
    conic: "원뿔",
    angle: "각도",
    startAngle: "시작 각도",
    contrast: (navy: string, purple: string) => ` 흰 글자 대비: 남색 쪽 ${navy}, 보라 쪽 ${purple}`,
    pink: (v: string) => `, 분홍 쪽 ${v}`,
    fallback: "대체 색",
  },
  en: {
    desc: { linear: "Linear: colors change along an imaginary line (angle sets the direction).", radial: "Radial: colors spread outward from a center point.", conic: "Conic: colors change as they rotate around a center point." },
    title: "New season is here",
    sub: "Browse now",
    legend: "Type",
    linear: "Linear",
    radial: "Radial",
    conic: "Conic",
    angle: "Angle",
    startAngle: "Start angle",
    contrast: (navy: string, purple: string) => ` White text contrast: navy side ${navy}, purple side ${purple}`,
    pink: (v: string) => `, pink side ${v}`,
    fallback: "fallback color",
  },
};

export function Gradient({ locale = "ko" }: { locale?: Locale }) {
  const x = GRAD_TEXT[locale];
  const [k, setK] = useState<Grad>("linear");
  const [deg, setDeg] = useState(135);
  const css = k === "linear" ? `linear-gradient(${deg}deg, #1e3a8a, #6d28d9)` : k === "radial" ? "radial-gradient(circle at 30% 30%, #6d28d9, #1e3a8a)" : `conic-gradient(from ${deg}deg, #1e3a8a, #6d28d9, #be185d, #1e3a8a)`;
  const desc = x.desc[k];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex h-36 flex-col justify-end rounded-xl p-4 text-white" style={{ backgroundColor: "#1e3a8a", backgroundImage: css }}>
        <p className="text-lg font-bold">{x.title}</p>
        <p className="text-sm">{x.sub}</p>
      </div>
      <div className="mt-3 space-y-1">
        <Pills legend={x.legend} value={k} options={[{ value: "linear", label: x.linear }, { value: "radial", label: x.radial }, { value: "conic", label: x.conic }]} onChange={setK} />
        {k !== "radial" && <Range label={k === "linear" ? x.angle : x.startAngle} value={deg} min={0} max={360} step={15} unit="°" onChange={setDeg} />}
      </div>
      <Live className="mt-1">
        {desc}{x.contrast(ratioText(contrastRatio("#ffffff", "#1e3a8a")), ratioText(contrastRatio("#ffffff", "#6d28d9")))}
        {k === "conic" ? x.pink(ratioText(contrastRatio("#ffffff", "#be185d"))) : ""}.
      </Live>
      <code className={code}>{`background-color: #1e3a8a; /* ${x.fallback} */\nbackground-image: ${css};`}</code>
    </div>
  );
}

/* ───────── 고대비 모드: 기본·대비 높이기·강제 색 ───────── */

type Hc = "default" | "more" | "forced";
const HC_TEXT = {
  ko: {
    mode: {
      default: "기본: 연한 테두리·회색 보조 글자·그림자로 카드를 구분해요.",
      more: "대비 높이기(prefers-contrast: more): 보조 글자를 본문만큼 진하게, 테두리를 2px 진한 선으로.",
      forced: "강제 색(forced-colors: active): 사용자 팔레트로 덮이고 그림자가 사라져요 — 그림자로만 구분하던 카드라 테두리를 넣었어요.",
    } as Record<Hc, string>,
    title: "결제 수단",
    sub: "카드 끝자리 4821",
    cta: "변경",
    legend: "사용자 설정 (이 사전의 체험: 흉내)",
    opts: { default: "기본", more: "대비 높이기", forced: "강제 색" },
    mid: " 보조 글자 대비 ",
    none: "/* 설정 없음 */",
    note: "애플 HIG: 직접 만든 색마다 라이트·다크 각각의 고대비 변형을. 실제 강제 색 팔레트는 사용자가 고른 색이에요.",
  },
  en: {
    mode: {
      default: "Default: the card is set apart with a light border, gray secondary text and a shadow.",
      more: "Increase contrast (prefers-contrast: more): secondary text as dark as body text, and borders as 2px dark lines.",
      forced: "Forced colors (forced-colors: active): the user's palette takes over and shadows disappear — the card was separated only by a shadow, so a border was added.",
    } as Record<Hc, string>,
    title: "Payment method",
    sub: "Card ending in 4821",
    cta: "Change",
    legend: "User setting (simulated in this dictionary)",
    opts: { default: "Default", more: "Increase contrast", forced: "Forced colors" },
    mid: " Secondary text contrast: ",
    none: "/* no setting */",
    note: "Apple HIG: give every custom color a high-contrast variant for both light and dark. The real forced-colors palette is whatever the user picked.",
  },
};

export function HighContrastMode({ locale = "ko" }: { locale?: Locale }) {
  const x = HC_TEXT[locale];
  const [m, setM] = useState<Hc>("default");
  const card: CSSProperties =
    m === "default"
      ? { background: "#ffffff", color: "#1d1d1f", boxShadow: "0 4px 14px rgb(0 0 0 / 0.12)" }
      : m === "more"
        ? { background: "#ffffff", color: "#000000", boxShadow: "inset 0 0 0 2px #000000" }
        : { background: "#000000", color: "#ffffff", border: "1px solid #ffffff" };
  const muted = m === "default" ? "#6e6e76" : m === "more" ? "#000000" : "#ffffff";
  const btn: CSSProperties = m === "forced" ? { background: "#000000", color: "#ffff00", border: "2px solid #ffff00" } : { background: "#3a50c8", color: "#ffffff", boxShadow: m === "more" ? "inset 0 0 0 2px #000000" : "none" };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="rounded-xl p-4" style={{ background: m === "forced" ? "#000000" : "#f4f4f6" }}>
        <div className="rounded-xl p-3" style={card}>
          <p className="text-sm font-bold">{x.title}</p>
          <p className="mt-1 text-sm" style={{ color: muted }}>
            {x.sub}
          </p>
          <span className="mt-3 inline-flex h-10 items-center rounded-lg px-4 text-sm font-bold" style={btn}>
            {x.cta}
          </span>
        </div>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={m} options={[{ value: "default", label: x.opts.default }, { value: "more", label: x.opts.more }, { value: "forced", label: x.opts.forced }]} onChange={setM} />
      </div>
      <Live className="mt-2">
        {x.mode[m]}
        {x.mid}
        {verdict(muted, m === "forced" ? "#000000" : "#ffffff", locale)}.
      </Live>
      <code className={code}>{m === "default" ? x.none : m === "more" ? "@media (prefers-contrast: more) { … }" : "@media (forced-colors: active) {\n  .card { border: 1px solid CanvasText; }\n}"}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}

