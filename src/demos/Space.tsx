"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { setTheme, useTheme } from "@/lib/theme";
import { Range } from "./Color";
import { Live, Pills } from "./ux";
import { panel } from "./ui";

// T-13 묶음 5: 간격·구성, 아이콘·이미지, 토큰·테마. 값을 바꾸면 무대가 바로 바뀌고 지금 상태를 글(role=status)로도 알린다.

const note = "mt-2 text-xs text-ink-muted";
const code = "mt-2 block overflow-x-auto rounded-lg bg-plate px-3 py-2 font-mono text-xs whitespace-pre text-ink";
const stage = "rounded-xl bg-canvas p-4 text-ink";

/** GOV.UK 반응형 간격 스케일(단위 0~9) — 640px 넘으면 큰 화면 값 */
const GV_SMALL = [0, 5, 10, 15, 15, 15, 20, 25, 30, 40];
const GV_LARGE = [0, 5, 10, 15, 20, 25, 30, 40, 50, 60];
export function govukSpacing(unit: number, viewport: number) {
  return (viewport > 640 ? GV_LARGE : GV_SMALL)[unit];
}

/* ───────── 간격 스케일 ───────── */

const SCALE_TEXT = {
  ko: {
    title: "알림 설정",
    desc: "받고 싶은 알림만 골라 주세요.",
    save: "저장",
    cancel: "취소",
    legend: "간격 값",
    scale: "스케일에서 (8·16·24)",
    adhoc: "제각각 (7·13·22)",
    liveOk: "8px 기본 단위 스케일의 8·16·24px — 다른 화면에서도 같은 단계만 써요.",
    liveAdhoc: "7·13·22px처럼 그때그때 고른 값 — 화면이 늘수록 비슷하지만 조금씩 다른 간격이 생겨요(카본: 단계 밖 값은 피하라).",
  },
  en: {
    title: "Notification settings",
    desc: "Pick only the notifications you want.",
    save: "Save",
    cancel: "Cancel",
    legend: "Spacing values",
    scale: "From the scale (8·16·24)",
    adhoc: "Ad hoc (7·13·22)",
    liveOk: "8·16·24px from a scale on an 8px base unit — every other screen uses the same steps too.",
    liveAdhoc: "Values picked on the spot, like 7·13·22px — as screens multiply, you get spacings that are close but slightly different (Carbon: avoid off-scale values).",
  },
};

export function SpacingScale({ locale = "ko" }: { locale?: Locale }) {
  const x = SCALE_TEXT[locale];
  const [ok, setOk] = useState(true);
  const g = ok ? [8, 16, 24] : [7, 13, 22];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage}>
        <div className="rounded-lg bg-surface shadow-[0_0_0_1px_var(--line)]" style={{ padding: g[2] }}>
          <p className="text-base font-bold">{x.title}</p>
          <p className="text-sm text-ink-muted" style={{ marginTop: g[0] }}>
            {x.desc}
          </p>
          <div className="flex" style={{ marginTop: g[1], gap: g[0] }}>
            <span className="rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-accent-ink">{x.save}</span>
            <span className="rounded-lg px-3 py-2 text-sm font-semibold shadow-[inset_0_0_0_1px_var(--line)]">{x.cancel}</span>
          </div>
        </div>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={ok ? "scale" : "adhoc"} options={[{ value: "scale", label: x.scale }, { value: "adhoc", label: x.adhoc }]} onChange={(v) => setOk(v === "scale")} />
      </div>
      <Live className="mt-2">{ok ? x.liveOk : x.liveAdhoc}</Live>
      <code className={code}>{`padding: ${g[2]}px; margin-top: ${g[0]}px / ${g[1]}px; gap: ${g[0]}px;`}</code>
    </div>
  );
}

/* ───────── 기본 간격 단위 ───────── */

const BASE_TEXT = {
  ko: {
    title: (u: number) => `기본 단위 ${u}px`,
    cta: "계속",
    legend: "기본 단위",
    options: ["4px (플루언트)", "8px (애틀래시안·USWDS)"],
    live: (pad: number, gap: number, btn: number, u: number) => `카드 안쪽 ${pad}px(×2), 간격 ${gap}px(×1), 버튼 높이 ${btn}px(×5) — 모두 ${u}의 배수예요.`,
    note: "기본 단위는 출처마다 8(애틀래시안·USWDS) 또는 4(플루언트). 배경의 가는 줄이 단위 간격이에요.",
  },
  en: {
    title: (u: number) => `Base unit ${u}px`,
    cta: "Continue",
    legend: "Base unit",
    options: ["4px (Fluent)", "8px (Atlassian · USWDS)"],
    live: (pad: number, gap: number, btn: number, u: number) => `Card padding ${pad}px (×2), gap ${gap}px (×1), button height ${btn}px (×5) — all multiples of ${u}.`,
    note: "The base unit is 8 (Atlassian · USWDS) or 4 (Fluent), depending on the source. The thin lines in the background mark the unit spacing.",
  },
};

export function BaseUnit({ locale = "ko" }: { locale?: Locale }) {
  const x = BASE_TEXT[locale];
  const [u, setU] = useState(8);
  const v = { pad: u * 2, gap: u, btn: u * 5 };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage} style={{ backgroundImage: `linear-gradient(color-mix(in srgb, var(--accent) 14%, transparent) 1px, transparent 1px)`, backgroundSize: `100% ${u}px` }}>
        <div className="rounded-lg bg-surface shadow-[0_0_0_1px_var(--line)]" style={{ padding: v.pad }}>
          <p className="text-sm font-bold">{x.title(u)}</p>
          <span className="mt-2 inline-flex items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink" style={{ height: v.btn, marginTop: v.gap }}>
            {x.cta}
          </span>
        </div>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={u} options={[{ value: 4, label: x.options[0] }, { value: 8, label: x.options[1] }]} onChange={setU} />
      </div>
      <Live className="mt-2">{x.live(v.pad, v.gap, v.btn, u)}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 여백 ───────── */

const WHITESPACE_TEXT = {
  ko: {
    plans: ["베이직", "프로", "팀"],
    label: "여백",
    tight: "여백이 거의 없어 카드가 붙어 보여요 — 카본: 붙은 요소는 하나하나 처리되지 않고 지나치기 쉽다.",
    roomy: "여백이 넉넉해 눈이 쉬어요 — 카드마다 따로 보여요.",
    mid: "카드 사이 여백으로 세 요금제가 따로 묶여 보여요.",
  },
  en: {
    plans: ["Basic", "Pro", "Team"],
    label: "White space",
    tight: "With almost no white space the cards look stuck together — Carbon: crowded elements aren't taken in one by one and are easy to skip.",
    roomy: "Plenty of white space gives the eyes a rest — each card stands on its own.",
    mid: "The white space between cards keeps the three plans visibly separate.",
  },
};
const PRICES_KO = ["0", "9,900", "29,000"];
const PRICES_EN = ["$0", "$9.90", "$29.00"];

export function Whitespace({ locale = "ko" }: { locale?: Locale }) {
  const x = WHITESPACE_TEXT[locale];
  const [s, setS] = useState(24);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} grid grid-cols-3`} style={{ gap: s, padding: Math.max(8, s) }}>
        {x.plans.map((n, i) => (
          <div key={n} className={`rounded-lg bg-surface text-center shadow-[0_0_0_1px_var(--line)] ${i === 1 ? "outline-2 outline-accent" : ""}`} style={{ padding: Math.max(6, s / 2) }}>
            <p className="text-xs font-bold">{n}</p>
            <p className="text-base font-bold tabular-nums">{locale === "en" ? PRICES_EN[i] : <>{PRICES_KO[i]}원</>}</p>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Range label={x.label} value={s} min={0} max={40} step={4} unit="px" onChange={setS} />
      </div>
      <Live className="mt-1">{s <= 4 ? x.tight : s >= 32 ? x.roomy : x.mid}</Live>
    </div>
  );
}

/* ───────── 밀도 ───────── */

const DENSITY = { "0": 52, "-1": 48, "-2": 44, "-3": 40 } as const;

const DENSITY_TEXT = {
  ko: {
    files: ["견적서_3월.pdf", "회의록_0302.docx", "디자인_시안.fig", "예산.xlsx"],
    legend: "밀도 (머티리얼 3)",
    base: "0 기본",
    live: (h: number) => <>줄 높이 {h}px — 단계마다 4px씩 줄였어요(머티리얼 3). 글자 크기와 체크박스 터치 영역(48×48)은 그대로예요.</>,
  },
  en: {
    files: ["Quote_March.pdf", "Meeting_notes_0302.docx", "Design_draft.fig", "Budget.xlsx"],
    legend: "Density (Material 3)",
    base: "0 Default",
    live: (h: number) => <>Row height {h}px — each step takes away 4px (Material 3). Font size and the checkbox touch target (48×48) stay the same.</>,
  },
};

export function Density({ locale = "ko" }: { locale?: Locale }) {
  const x = DENSITY_TEXT[locale];
  const [d, setD] = useState<keyof typeof DENSITY>("0");
  const h = DENSITY[d];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="overflow-hidden rounded-xl bg-surface text-sm text-ink shadow-[0_0_0_1px_var(--line)]">
        {x.files.map((f) => (
          <div key={f} className="flex items-center gap-3 border-b border-line px-3 last:border-0" style={{ height: h }}>
            <span className="grid size-12 shrink-0 place-items-center" style={{ marginBlock: -4 }}>
              <span className="size-4 rounded border-2 border-ink-muted" />
            </span>
            {f}
          </div>
        ))}
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={d} options={[{ value: "0", label: x.base }, { value: "-1", label: "-1" }, { value: "-2", label: "-2" }, { value: "-3", label: "-3" }]} onChange={setD} />
      </div>
      <Live className="mt-2">{x.live(h)}</Live>
    </div>
  );
}

/* ───────── 균형 ───────── */

type Bal = "sym" | "asym" | "off";
const BAL_TEXT: Record<Locale, { live: Record<Bal, string>; promo: string; promoShort: string; legend: string; sym: string; asym: string; off: string }> = {
  ko: {
    live: {
      sym: "대칭 균형: 가운데 축 양쪽이 같아요 — 조용하고 안정적(NN/g).",
      asym: "비대칭 균형: 왼쪽 큰 글자와 오른쪽 그림의 무게가 맞아요 — 역동적(NN/g).",
      off: "쏠림: 무거운 것이 다 왼쪽에 있어 오른쪽이 비어 보여요 — 균형이 깨졌어요.",
    },
    promo: "봄 신상품 30%",
    promoShort: "봄 신상품",
    legend: "배치",
    sym: "대칭",
    asym: "비대칭",
    off: "쏠림",
  },
  en: {
    live: {
      sym: "Symmetrical balance: both sides of the center axis match — calm and stable (NN/g).",
      asym: "Asymmetrical balance: the big text on the left and the picture on the right weigh the same — dynamic (NN/g).",
      off: "Lopsided: everything heavy sits on the left, so the right looks empty — the balance is broken.",
    },
    promo: "Spring arrivals 30%",
    promoShort: "Spring arrivals",
    legend: "Layout",
    sym: "Symmetrical",
    asym: "Asymmetrical",
    off: "Lopsided",
  },
};

export function Balance({ locale = "ko" }: { locale?: Locale }) {
  const x = BAL_TEXT[locale];
  const [b, setB] = useState<Bal>("asym");
  const box = "rounded-lg bg-accent-soft";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} relative h-40`}>
        <span className="absolute inset-y-2 left-1/2 border-l border-dashed border-ink-muted/50" />
        {b === "sym" && (
          <div className="flex h-full items-center justify-center gap-4">
            <div className={`${box} h-20 w-24`} />
            <div className={`${box} h-20 w-24`} />
          </div>
        )}
        {b === "asym" && (
          <div className="flex h-full items-center justify-between">
            <p className="w-1/2 text-2xl leading-tight font-black">{x.promo}</p>
            <div className={`${box} h-28 w-32`} />
          </div>
        )}
        {b === "off" && (
          <div className="flex h-full items-center gap-2">
            <p className="text-2xl leading-tight font-black">{x.promoShort}</p>
            <div className={`${box} h-28 w-24`} />
          </div>
        )}
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={b} options={[{ value: "sym", label: x.sym }, { value: "asym", label: x.asym }, { value: "off", label: x.off }]} onChange={setB} />
      </div>
      <Live className="mt-2">{x.live[b]}</Live>
    </div>
  );
}

/* ───────── 반응형 간격 ───────── */

const RS_TEXT = {
  ko: {
    cards: ["공지", "이벤트"],
    range: "화면 폭 (이 사전의 체험: 흉내)",
    live: (large: boolean, sec: number, card: number, tiny: number) => `${large ? "큰 화면" : "작은 화면"}(640px 기준): 구역 여백(단위 8) ${sec}px, 카드 사이(단위 4) ${card}px, 점과 글자 사이(단위 2) ${tiny}px — 단위 0~3은 화면과 상관없이 같아요(GOV.UK).`,
  },
  en: {
    cards: ["Notices", "Events"],
    range: "Screen width (simulated in this demo)",
    live: (large: boolean, sec: number, card: number, tiny: number) => `${large ? "Large screen" : "Small screen"} (640px breakpoint): section spacing (unit 8) ${sec}px, between cards (unit 4) ${card}px, between dot and text (unit 2) ${tiny}px — units 0–3 stay the same on any screen (GOV.UK).`,
  },
};

export function ResponsiveSpacing({ locale = "ko" }: { locale?: Locale }) {
  const x = RS_TEXT[locale];
  const [vp, setVp] = useState(1024);
  const sec = govukSpacing(8, vp);
  const card = govukSpacing(4, vp);
  const tiny = govukSpacing(2, vp);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={stage} style={{ paddingBlock: sec / 2 }}>
        <div className="grid grid-cols-2" style={{ gap: card }}>
          {x.cards.map((t) => (
            <div key={t} className="flex items-center rounded-lg bg-surface p-2 text-sm font-semibold shadow-[0_0_0_1px_var(--line)]" style={{ gap: tiny }}>
              <span className="size-3 rounded-full bg-accent" />
              {t}
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3">
        <Range label={x.range} value={vp} min={320} max={1440} step={20} unit="px" onChange={setVp} />
      </div>
      <Live className="mt-1">{x.live(vp > 640, sec, card, tiny)}</Live>
    </div>
  );
}

/* ───────── 대비 (시각 디자인 원리) ───────── */

type Diff = "none" | "size" | "color" | "both";

const VC_TEXT = {
  ko: {
    tools: ["복사", "이동", "이름 바꾸기"],
    del: "삭제",
    legend: "삭제 버튼을 다르게",
    same: "똑같이",
    size: "크기",
    color: "색",
    both: "크기+색",
    liveNone: "삭제가 다른 버튼과 똑같아 다르게 동작한다는 걸 알 수 없어요.",
    liveDiff: "삭제만 다르게 보여요 — NN/g: 다른 것을 다르게 보여 구분하는 것이 대비 원리. 다른 버튼 글자는 흐리지 않았어요(명도 대비는 그대로).",
  },
  en: {
    tools: ["Copy", "Move", "Rename"],
    del: "Delete",
    legend: "Make the Delete button different",
    same: "Same",
    size: "Size",
    color: "Color",
    both: "Size + color",
    liveNone: "Delete looks just like the other buttons, so you can't tell it behaves differently.",
    liveDiff: "Only Delete looks different — NN/g: showing different things differently so they stand apart is the contrast principle. The other buttons' text wasn't dimmed (their color contrast stays the same).",
  },
};

export function VisualContrast({ locale = "ko" }: { locale?: Locale }) {
  const x = VC_TEXT[locale];
  const [d, setD] = useState<Diff>("none");
  const del: CSSProperties = {
    color: d === "color" || d === "both" ? "#b91c1c" : undefined,
    boxShadow: `inset 0 0 0 ${d === "color" || d === "both" ? 2 : 1}px ${d === "color" || d === "both" ? "#b91c1c" : "var(--line)"}`,
    fontSize: d === "size" || d === "both" ? 16 : 14,
    fontWeight: d === "size" || d === "both" ? 800 : 600,
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="flex flex-wrap items-center gap-2 rounded-xl bg-white p-4 text-[#1d1d1f]">
        {x.tools.map((t) => (
          <span key={t} className="rounded-lg px-3 py-2 text-sm font-semibold shadow-[inset_0_0_0_1px_#d4d4d8]">
            {t}
          </span>
        ))}
        <span className="rounded-lg px-3 py-2" style={del}>
          {d === "none" ? x.del : `🗑 ${x.del}`}
        </span>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={d} options={[{ value: "none", label: x.same }, { value: "size", label: x.size }, { value: "color", label: x.color }, { value: "both", label: x.both }]} onChange={setD} />
      </div>
      <Live className="mt-2">{d === "none" ? x.liveNone : x.liveDiff}</Live>
    </div>
  );
}

/* ───────── 황금비 ───────── */

const GR_TEXT = {
  ko: {
    body: "본문",
    range: "큰 쪽 : 작은 쪽 비율",
    live: (big: number, small: number, r: number) => `960px를 ${big} : ${small}로 나눴어요(비율 ${r}).`,
    golden: " 황금비 — Smashing Magazine 예(593 : 367)와 같아요.",
    hint: " 황금비는 1.618이에요.",
    note: "Smashing Magazine: 웹 디자인이 꼭 황금비로 짜여야 하는 것은 아니다.",
  },
  en: {
    body: "Content",
    range: "Large : small ratio",
    live: (big: number, small: number, r: number) => `960px split into ${big} : ${small} (ratio ${r}).`,
    golden: " The golden ratio — same as the Smashing Magazine example (593 : 367).",
    hint: " The golden ratio is 1.618.",
    note: "Smashing Magazine: web design doesn't have to be built on the golden ratio.",
  },
};

export function GoldenRatio({ locale = "ko" }: { locale?: Locale }) {
  const x = GR_TEXT[locale];
  const [r, setR] = useState(1.618);
  const W = 960;
  const big = Math.round(W / (1 + 1 / r));
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} flex h-28 gap-1`}>
        <div className="grid place-items-center rounded-lg bg-accent-soft text-sm font-bold" style={{ flex: r }}>
          {x.body} {big}px
        </div>
        <div className="grid place-items-center rounded-lg bg-plate text-sm font-bold" style={{ flex: 1 }}>
          {W - big}px
        </div>
      </div>
      <div className="mt-3">
        <Range label={x.range} value={r} min={1} max={2.5} step={0.001} onChange={(v) => setR(Math.round(v * 1000) / 1000)} />
      </div>
      <Live className="mt-1">
        {x.live(big, W - big, r)}
        {Math.abs(r - 1.618) < 0.01 ? x.golden : x.hint}
      </Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 외곽선·채움 아이콘 ───────── */

const TABS = [
  { k: "home", d: "M4 11 12 4l8 7v9h-5v-6H9v6H4z" },
  { k: "fav", d: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" },
  { k: "me", d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 9a7 7 0 0 1 14 0z" },
];

const OF_TEXT = {
  ko: {
    tabs: ["홈", "즐겨찾기", "내 정보"],
    tablist: "하단 탭 예시",
    legend: "고른 탭 표시",
    fill: "채움 + 색",
    color: "색만",
    liveFill: "고른 탭은 채움 아이콘, 나머지는 외곽선 — 색을 구분하기 어려워도 모양으로 알아봐요(애플 fill 변형, 플루언트 Filled = 선택).",
    liveColor: "색만 바뀌어요 — 색을 구분하기 어려우면 어느 탭인지 알기 어려워요.",
  },
  en: {
    tabs: ["Home", "Favorites", "Profile"],
    tablist: "Example bottom tabs",
    legend: "How the selected tab shows",
    fill: "Fill + color",
    color: "Color only",
    liveFill: "The selected tab gets a filled icon, the rest stay outlined — even if colors are hard to tell apart, the shape shows it (Apple's fill variant, Fluent Filled = selected).",
    liveColor: "Only the color changes — if colors are hard to tell apart, it's hard to know which tab is selected.",
  },
};

export function OutlinedFilledIcons({ locale = "ko" }: { locale?: Locale }) {
  const x = OF_TEXT[locale];
  const [sel, setSel] = useState("fav");
  const [fill, setFill] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex justify-around rounded-xl bg-surface p-2 shadow-[0_0_0_1px_var(--line)]" role="tablist" aria-label={x.tablist}>
        {TABS.map((t, i) => {
          const on = sel === t.k;
          return (
            <button key={t.k} type="button" role="tab" aria-selected={on} onClick={() => setSel(t.k)} className={`flex min-w-16 flex-col items-center gap-0.5 rounded-lg px-2 py-1 text-xs font-semibold ${on ? "text-accent" : "text-ink-muted"}`}>
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill={on && fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
                <path d={t.d} />
              </svg>
              {x.tabs[i]}
            </button>
          );
        })}
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={fill ? "fill" : "color"} options={[{ value: "fill", label: x.fill }, { value: "color", label: x.color }]} onChange={(v) => setFill(v === "fill")} />
      </div>
      <Live className="mt-2">{fill ? x.liveFill : x.liveColor}</Live>
    </div>
  );
}

/* ───────── 아이콘 획 굵기 ───────── */

const SW_TEXT = {
  ko: {
    rows: ["알림", "보안", "저장 공간"],
    range: "아이콘 획 굵기 (stroke-width)",
    legend: "옆 글자",
    regular: "보통 400",
    bold: "굵게 700",
    match: "아이콘 선과 옆 글자 굵기가 어울려요 — 애플: 아이콘과 옆 글자의 굵기를 맞춰라.",
    thin: "아이콘이 글자보다 가늘어 흐려 보여요 — 머티리얼 3: 24dp 아이콘에 너무 가는 굵기는 피한다.",
    heavy: "아이콘이 글자보다 무거워 아이콘만 튀어요.",
    note: "어울림 기준(보통 글자 1.4~2.1, 굵은 글자 2.2 이상)은 이 체험의 예시예요.",
  },
  en: {
    rows: ["Notifications", "Security", "Storage"],
    range: "Icon stroke weight (stroke-width)",
    legend: "Text beside it",
    regular: "Regular 400",
    bold: "Bold 700",
    match: "The icon lines and the text beside them match in weight — Apple: match an icon's weight to the text next to it.",
    thin: "The icons are thinner than the text and look faint — Material 3: avoid weights that are too thin for 24dp icons.",
    heavy: "The icons are heavier than the text, so only the icons stand out.",
    note: "The matching ranges (1.4–2.1 for regular text, 2.2 or more for bold) are examples for this demo.",
  },
};

export function IconStrokeWeight({ locale = "ko" }: { locale?: Locale }) {
  const x = SW_TEXT[locale];
  const [sw, setSw] = useState(1.8);
  const [bold, setBold] = useState(false);
  const match = bold ? sw >= 2.2 : sw >= 1.4 && sw <= 2.1;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-2`}>
        {x.rows.map((t, i) => (
          <div key={t} className="flex items-center gap-2 text-base" style={{ fontWeight: bold ? 700 : 400 }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
              <path d={["M6 17h12l-1.5-2V10a4.5 4.5 0 0 0-9 0v5zM10 20h4", "M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z", "M4 7h16v10H4zM8 11h8"][i]} />
            </svg>
            {t}
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1">
        <Range label={x.range} value={sw} min={0.8} max={3} step={0.1} onChange={(v) => setSw(Math.round(v * 10) / 10)} />
        <Pills legend={x.legend} value={bold ? "bold" : "regular"} options={[{ value: "regular", label: x.regular }, { value: "bold", label: x.bold }]} onChange={(v) => setBold(v === "bold")} />
      </div>
      <Live className="mt-1">{match ? x.match : sw < 1.4 ? x.thin : x.heavy}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 일러스트레이션 ───────── */

const IL_TEXT = {
  ko: {
    title: "‘파란 고래’에 맞는 결과가 없어요",
    desc: "다른 검색어로 찾아보세요.",
    check: "스팟 일러스트 넣기",
    liveOn: "한 개념(찾아봤지만 없음)을 담은 스팟 일러스트 — 애틀래시안: 빈 상태·오류 상태에. 단색 면, 그림자·그라디언트 없음(GOV.UK).",
    liveOff: "글만 있어요 — 무슨 상황인지는 전해지지만 분위기는 덜 전해져요.",
  },
  en: {
    title: "No results for ‘blue whale’",
    desc: "Try a different search term.",
    check: "Add a spot illustration",
    liveOn: "A spot illustration carrying one idea (searched, found nothing) — Atlassian: for empty and error states. Flat color, no shadows or gradients (GOV.UK).",
    liveOff: "Text only — the situation still comes across, but less of the mood does.",
  },
};

export function Illustration({ locale = "ko" }: { locale?: Locale }) {
  const x = IL_TEXT[locale];
  const [on, setOn] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} flex flex-col items-center py-6 text-center`}>
        {on && (
          <svg width="88" height="72" viewBox="0 0 88 72">
            <ellipse cx="44" cy="64" rx="30" ry="5" fill="var(--plate)" />
            <rect x="14" y="10" width="44" height="50" rx="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
            <path d="M22 24h28M22 32h20M22 40h24" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="62" cy="40" r="12" fill="var(--surface)" stroke="var(--ink)" strokeWidth="3" />
            <path d="m71 49 8 8" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          </svg>
        )}
        <p className="mt-2 text-base font-bold">{x.title}</p>
        <p className="mt-1 text-sm text-ink-muted">{x.desc}</p>
      </div>
      <label className="mt-3 flex min-h-10 items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} className="size-4 accent-accent" />
        {x.check}
      </label>
      <Live className="mt-1">{on ? x.liveOn : x.liveOff}</Live>
    </div>
  );
}

/* ───────── 광학 정렬 ───────── */

const OA_TEXT = {
  ko: {
    center: "기하학적 가운데",
    right: (dx: number) => `오른쪽 ${dx}px`,
    range: "오른쪽으로 옮기기",
    guide: "가운데 선 보기",
    live0: "둘 다 수치상 가운데 — ▶는 왼쪽이 무거워 왼쪽으로 치우쳐 보여요(애플 HIG: 비대칭 아이콘).",
    liveOk: (dx: number) => `오른쪽 원은 ${dx}px 옮겨 눈에 더 가운데로 보여요 — 광학 정렬.`,
    liveFar: (dx: number) => `${dx}px는 너무 옮겨 이번엔 오른쪽으로 치우쳐 보여요.`,
    note: "몇 px가 알맞은지는 눈으로 정해요 — 애플은 보정을 아이콘 여백에 넣으라고 해요.",
  },
  en: {
    center: "Geometric center",
    right: (dx: number) => `Right ${dx}px`,
    range: "Shift right",
    guide: "Show center line",
    live0: "Both are centered by the numbers — ▶ is heavier on the left, so it looks shifted left (Apple HIG: asymmetric icons).",
    liveOk: (dx: number) => `The right circle is shifted ${dx}px and looks more centered to the eye — optical alignment.`,
    liveFar: (dx: number) => `${dx}px is too far — now it looks shifted right.`,
    note: "How many px is right is decided by eye — Apple says to build the correction into the icon's padding.",
  },
};

export function OpticalAlignment({ locale = "ko" }: { locale?: Locale }) {
  const x = OA_TEXT[locale];
  const [dx, setDx] = useState(0);
  const [guide, setGuide] = useState(true);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} flex items-center justify-center gap-8`}>
        {[0, dx].map((v, i) => (
          <div key={i} className="text-center">
            <div className="relative grid size-24 place-items-center rounded-full bg-accent text-accent-ink">
              {guide && <span className="absolute inset-y-2 left-1/2 border-l border-dashed border-accent-ink/60" />}
              <svg width="40" height="40" viewBox="0 0 40 40" style={{ transform: `translateX(${v}px)` }}>
                <path d="M8 4 36 20 8 36z" fill="currentColor" />
              </svg>
            </div>
            <p className="mt-1 text-xs font-semibold text-ink-muted">{i === 0 ? x.center : x.right(dx)}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1">
        <Range label={x.range} value={dx} min={0} max={8} step={1} unit="px" onChange={setDx} />
        <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={guide} onChange={(e) => setGuide(e.target.checked)} className="size-4 accent-accent" />
          {x.guide}
        </label>
      </div>
      <Live className="mt-1">{dx === 0 ? x.live0 : dx <= 4 ? x.liveOk(dx) : x.liveFar(dx)}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 디자인 토큰 ───────── */

const TOKENS = {
  light: { "color.background.surface": "#ffffff", "color.text.primary": "#1d1d1f", "color.text.subtle": "#5f5f66", "color.background.brand": "#0066cc", "space.200": "16px", "radius.medium": "6px" },
  dark: { "color.background.surface": "#1c1c1f", "color.text.primary": "#f5f5f7", "color.text.subtle": "#a1a1a8", "color.background.brand": "#5aa2ff", "space.200": "16px", "radius.medium": "6px" },
};

const TOKENS_TEXT = {
  ko: {
    title: "결제 완료",
    body: "영수증을 메일로 보냈어요.",
    cta: "주문 보기",
    legend: "토큰 값 묶음",
    light: "라이트",
    dark: "다크",
    live: (mode: string) => `카드는 토큰 이름만 써요 — 값 묶음을 ${mode}로 바꾸니 이름은 그대로, 색 값만 바뀌었어요(간격·모서리 토큰은 같은 값).`,
  },
  en: {
    title: "Payment complete",
    body: "We emailed your receipt.",
    cta: "View order",
    legend: "Token value set",
    light: "Light",
    dark: "Dark",
    live: (mode: string) => `The card uses token names only — switching the value set to ${mode} keeps the names and changes only the color values (spacing and radius tokens keep the same values).`,
  },
};

export function DesignTokens({ locale = "ko" }: { locale?: Locale }) {
  const x = TOKENS_TEXT[locale];
  const [m, setM] = useState<keyof typeof TOKENS>("light");
  const t = TOKENS[m];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" style={{ background: t["color.background.surface"], color: t["color.text.primary"], padding: t["space.200"], borderRadius: t["radius.medium"], boxShadow: "0 0 0 1px #8f909a66" }}>
        <p className="font-bold">{x.title}</p>
        <p className="text-sm" style={{ color: t["color.text.subtle"] }}>
          {x.body}
        </p>
        <span className="mt-2 inline-block px-3 py-1.5 text-sm font-semibold" style={{ background: t["color.background.brand"], color: m === "light" ? "#ffffff" : "#0b1220", borderRadius: t["radius.medium"] }}>
          {x.cta}
        </span>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={m} options={[{ value: "light", label: x.light }, { value: "dark", label: x.dark }]} onChange={setM} />
      </div>
      <Live className="mt-2">{x.live(m === "light" ? x.light : x.dark)}</Live>
      <code className={code}>{Object.entries(t).map(([k, v]) => `${k}: ${v}`).join("\n")}</code>
    </div>
  );
}

/* ───────── 토큰 계층 ───────── */

const REF = { blue: "#2563eb", green: "#15803d", purple: "#7c3aed" } as const;

const TIERS_TEXT = {
  ko: {
    reference: "reference (원시 값)",
    system: "system (쓰임)",
    component: "component (부품)",
    button: "버튼",
    legend: "system 토큰이 가리키는 원시 값",
    blue: "파랑",
    green: "초록",
    purple: "보라",
    live: "쓰임 층(system) 한 곳만 다른 원시 값을 가리키게 바꿨는데 버튼까지 따라 바뀌었어요 — 머티리얼 3: 테마는 system 층에서 일어난다.",
  },
  en: {
    reference: "reference (raw value)",
    system: "system (role)",
    component: "component (part)",
    button: "Button",
    legend: "Raw value the system token points to",
    blue: "Blue",
    green: "Green",
    purple: "Purple",
    live: "Only the system tier was changed to point to a different raw value, and the button followed — Material 3: theming happens at the system tier.",
  },
};

export function TokenTiers({ locale = "ko" }: { locale?: Locale }) {
  const x = TIERS_TEXT[locale];
  const [ref, setRef] = useState<keyof typeof REF>("blue");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className={`${stage} space-y-2 text-xs font-semibold`}>
        {[
          { k: x.reference, v: `--ref-${ref}-600: ${REF[ref]}` },
          { k: x.system, v: `--sys-color-primary: var(--ref-${ref}-600)` },
          { k: x.component, v: "--button-bg: var(--sys-color-primary)" },
        ].map((r, i) => (
          <div key={r.k} className="flex items-center gap-2" style={{ marginLeft: i * 16 }}>
            <span className="size-4 shrink-0 rounded" style={{ background: REF[ref] }} />
            <span className="text-ink-muted">{r.k}</span>
            <code className="font-mono">{r.v}</code>
          </div>
        ))}
        <span className="mt-1 inline-block rounded-lg px-3 py-2 text-sm text-white" style={{ background: REF[ref] }}>
          {x.button}
        </span>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={ref} options={[{ value: "blue", label: x.blue }, { value: "green", label: x.green }, { value: "purple", label: x.purple }]} onChange={setRef} />
      </div>
      <Live className="mt-2">{x.live}</Live>
    </div>
  );
}

/* ───────── 테마 ───────── */

const THEMES = {
  light: { bg: "#ffffff", fg: "#1d1d1f", sub: "#5f5f66", line: "#e2e2e7", brand: "#0066cc", onBrand: "#ffffff", pad: 16 },
  dark: { bg: "#1c1c1f", fg: "#f5f5f7", sub: "#a1a1a8", line: "#303035", brand: "#5aa2ff", onBrand: "#0b1220", pad: 16 },
  contrast: { bg: "#000000", fg: "#ffffff", sub: "#ffffff", line: "#ffffff", brand: "#ffff00", onBrand: "#000000", pad: 16 },
  compact: { bg: "#ffffff", fg: "#1d1d1f", sub: "#5f5f66", line: "#e2e2e7", brand: "#0066cc", onBrand: "#ffffff", pad: 8 },
};

const THEME_TEXT = {
  ko: {
    title: "팀 회의",
    sub: "오후 3시 · 회의실 B",
    cta: "참석",
    legend: "테마",
    opts: { light: "라이트", dark: "다크", contrast: "고대비", compact: "조밀" },
    lead: "같은 카드, 같은 토큰 이름 — ",
    compact: "조밀 테마는 색이 아니라 간격 값만 줄였어요(애틀래시안: 색 아닌 테마도 있다).",
    other: "테마가 바꾼 것은 값 묶음뿐이에요(애틀래시안: 라이트·다크·고대비는 모두 테마의 예).",
  },
  en: {
    title: "Team meeting",
    sub: "3 PM · Room B",
    cta: "Attend",
    legend: "Theme",
    opts: { light: "Light", dark: "Dark", contrast: "High contrast", compact: "Compact" },
    lead: "Same card, same token names — ",
    compact: "The compact theme only shrank the spacing values, not the colors (Atlassian: there are non-color themes too).",
    other: "All the theme changed is the set of values (Atlassian: light, dark and high contrast are all examples of themes).",
  },
};

export function Theme({ locale = "ko" }: { locale?: Locale }) {
  const x = THEME_TEXT[locale];
  const [k, setK] = useState<keyof typeof THEMES>("light");
  const t = THEMES[k];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div aria-hidden="true" className="rounded-xl" style={{ background: t.bg, color: t.fg, padding: t.pad, boxShadow: `0 0 0 ${k === "contrast" ? 2 : 1}px ${t.line}` }}>
        <p className="font-bold">{x.title}</p>
        <p className="text-sm" style={{ color: t.sub }}>
          {x.sub}
        </p>
        <span className="inline-block rounded-lg px-3 py-1.5 text-sm font-semibold" style={{ background: t.brand, color: t.onBrand, marginTop: t.pad / 2 }}>
          {x.cta}
        </span>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={k} options={[{ value: "light", label: x.opts.light }, { value: "dark", label: x.opts.dark }, { value: "contrast", label: x.opts.contrast }, { value: "compact", label: x.opts.compact }]} onChange={setK} />
      </div>
      <Live className="mt-2">
        {x.lead}
        {k === "compact" ? x.compact : x.other}
      </Live>
    </div>
  );
}

/* ───────── 다크 모드: 이 사이트의 진짜 장치 ───────── */

function subscribeScheme(cb: () => void) {
  const mq = matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// 저장한 선택(없으면 시스템 따르기) — 서버에서는 null
const readSaved = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};
function subscribeSaved(cb: () => void) {
  window.addEventListener("theme-saved", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("theme-saved", cb);
    window.removeEventListener("storage", cb);
  };
}

const DARK_TEXT = {
  ko: {
    os: "운영체제·브라우저 설정 ",
    now: "지금 이 사이트: ",
    dark: "다크",
    light: "라이트",
    following: "(시스템을 따르는 중)",
    remembering: "(직접 고른 값을 기억하는 중)",
    legend: "이 사이트의 모드 (진짜로 바뀌어요)",
    system: "시스템 따르기",
    liveSystem: "시스템 설정을 따라요 — 운영체제에서 다크로 바꾸면 이 사이트도 따라가요(MDN prefers-color-scheme).",
    liveSaved: (dark: boolean) => `직접 고른 ${dark ? "다크" : "라이트"}를 기억해요(localStorage) — CSS-Tricks식 바꾸기 단추. 애플 HIG는 앱 전용 설정 대신 시스템 설정을 따르라고 해요.`,
    codeComment: "스크롤바·폼 컨트롤 색까지 (MDN color-scheme)",
    note: "이 사전은 머리줄의 달·해 단추와 같은 장치를 써요. 색은 뒤집지 않고 다크 값을 따로 골랐어요(애플 HIG).",
  },
  en: {
    os: "OS/browser setting ",
    now: "This site right now: ",
    dark: "Dark",
    light: "Light",
    following: "(following the system)",
    remembering: "(remembering your choice)",
    legend: "This site's mode (it really changes)",
    system: "Follow system",
    liveSystem: "Following the system setting — switch your OS to dark and this site follows (MDN prefers-color-scheme).",
    liveSaved: (dark: boolean) => `Remembering your choice of ${dark ? "dark" : "light"} (localStorage) — a CSS-Tricks-style toggle button. Apple HIG says to follow the system setting instead of an app-only setting.`,
    codeComment: "scrollbars and form controls too (MDN color-scheme)",
    note: "This dictionary uses the same mechanism as the moon/sun button in the header. Dark colors were picked separately rather than inverted (Apple HIG).",
  },
};

export function DarkMode({ locale = "ko" }: { locale?: Locale }) {
  const x = DARK_TEXT[locale];
  const theme = useTheme();
  const systemDark = useSyncExternalStore(subscribeScheme, () => matchMedia("(prefers-color-scheme: dark)").matches, () => false);
  const saved = useSyncExternalStore(subscribeSaved, readSaved, () => null);
  const choose = (v: "light" | "dark" | "system") => {
    if (v === "system") {
      try {
        localStorage.removeItem("theme");
      } catch {}
      document.documentElement.dataset.theme = systemDark ? "dark" : "light";
    } else setTheme(v);
    window.dispatchEvent(new Event("theme-saved"));
  };
  const value = saved === "light" || saved === "dark" ? saved : "system";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={`${stage} text-sm`}>
        <p>
          {x.os}
          <code className="font-mono">prefers-color-scheme</code>: <b>{systemDark ? "dark" : "light"}</b>
        </p>
        <p className="mt-1">
          {x.now}
          <b>{theme === "dark" ? x.dark : theme === "light" ? x.light : "…"}</b> {value === "system" ? x.following : x.remembering}
        </p>
      </div>
      <div className="mt-3">
        <Pills legend={x.legend} value={value} options={[{ value: "system", label: x.system }, { value: "light", label: x.light }, { value: "dark", label: x.dark }]} onChange={choose} />
      </div>
      <Live className="mt-2">
        {value === "system" ? x.liveSystem : x.liveSaved(value === "dark")}
      </Live>
      <code className={code}>{`:root { color-scheme: ${theme ?? "light"}; }  /* ${x.codeComment} */\n@media (prefers-color-scheme: dark) { … }`}</code>
      <p className={note}>{x.note}</p>
    </div>
  );
}
