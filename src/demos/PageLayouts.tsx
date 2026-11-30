"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Seg } from "./Layouts";
import type { Locale } from "@/lib/i18n";
import { panel, secondaryBtn } from "./ui";

const box = "rounded-lg bg-surface px-2 py-1.5 text-xs font-bold";

const MAGAZINE_TEXT = {
  ko: {
    stories: ["물가 오른 이유", "주말 날씨", "새 지하철 노선", "도서관 야간 개방"],
    legend: "배치",
    magazine: "매거진",
    list: "같은 크기 목록",
    today: "오늘의 기사",
    lead: "머리기사: 동네 시장이 돌아왔다",
    leadSub: "주말마다 열리는 시장에 사람이 몰린다.",
    noteMag: "편집자가 정한 머리기사가 가장 넓은 자리를 차지해요.",
    noteList: "모두 같은 크기면 무엇이 중요한지 보이지 않아요.",
  },
  en: {
    stories: ["Why prices went up", "Weekend weather", "New subway line", "Library opens late"],
    legend: "Layout",
    magazine: "Magazine",
    list: "Equal-size list",
    today: "Today's stories",
    lead: "Top story: The neighborhood market is back",
    leadSub: "Crowds flock to the market every weekend.",
    noteMag: "The top story the editors picked takes the widest spot.",
    noteList: "When everything is the same size, you can't tell what matters.",
  },
};

/** 매거진 레이아웃: 머리기사 하나를 크게, 나머지를 단에 나눈다. 문서 순서 = 머리기사 먼저. */
export function MagazineLayout({ locale = "ko" }: { locale?: Locale }) {
  const tx = MAGAZINE_TEXT[locale];
  const [mode, setMode] = useState<"magazine" | "list">("magazine");
  const mag = mode === "magazine";
  const STORIES = tx.stories;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={mode}
        onChange={setMode}
        options={[
          ["magazine", tx.magazine],
          ["list", tx.list],
        ]}
      />
      <ul
        aria-label={tx.today}
        className="mt-3 grid gap-2 rounded-xl bg-plate p-2"
        style={mag ? { gridTemplateColumns: "2fr 1fr 1fr", gridTemplateAreas: '"lead lead a" "lead lead b" "c d d"' } : { gridTemplateColumns: "1fr 1fr" }}
      >
        <li className="flex flex-col justify-end rounded-lg bg-surface p-2" style={mag ? { gridArea: "lead" } : undefined}>
          <div aria-hidden="true" className={`mb-2 rounded-md bg-accent-soft ${mag ? "h-20" : "h-8"}`} />
          <span className={`font-bold ${mag ? "text-lg leading-6" : "text-xs"}`}>{tx.lead}</span>
          {mag && <span className="mt-1 text-xs text-ink-muted">{tx.leadSub}</span>}
        </li>
        {STORIES.map((s, i) => (
          <li key={s} className={box} style={mag ? { gridArea: "abcd"[i] } : undefined}>
            {s}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-ink-muted">{mag ? tx.noteMag : tx.noteList}</p>
    </div>
  );
}

const BRICKS = [64, 36, 80, 48, 58, 40, 74, 32, 52];
const MASONRY_TEXT = {
  ko: {
    notes: {
      js: "1·2·3이 위쪽에 왼→오로 놓이고, 다음 카드는 가장 짧은 단 아래로 가요. 세로 빈틈이 없어요.",
      columns: "CSS columns는 1단을 위→아래로 채운 뒤 2단으로 넘어가요. 빈틈은 없지만 읽는 순서가 바뀌어요.",
      grid: "줄 맞춘 격자는 줄마다 가장 긴 카드에 맞춰 짧은 카드 아래가 비어요.",
    },
    method: "방식",
    js: "짧은 단에",
    grid: "줄 맞춤",
    cols: "단 수",
    colN: (n: number) => `${n}단`,
    group: "카드 배치 (번호 = 문서 순서)",
  },
  en: {
    notes: {
      js: "1, 2 and 3 sit across the top from left to right, and each next card goes under the shortest column. No vertical gaps.",
      columns: "CSS columns fills column 1 top to bottom before moving to column 2. No gaps, but the reading order changes.",
      grid: "An aligned grid sizes each row to its tallest card, leaving gaps under the shorter ones.",
    },
    method: "Method",
    js: "Shortest column",
    grid: "Aligned rows",
    cols: "Columns",
    colN: (n: number) => `${n} columns`,
    group: "Card layout (number = document order)",
  },
};

/** 마소너리: 자바스크립트식(가장 짧은 단에 넣기) · CSS columns(단 위→아래) · 줄 맞춘 격자를 번호로 비교한다. */
export function MasonryLayout({ locale = "ko" }: { locale?: Locale }) {
  const tx = MASONRY_TEXT[locale];
  const id = useId();
  const [mode, setMode] = useState<"js" | "columns" | "grid">("js");
  const [cols, setCols] = useState(3);
  const brick = (h: number, i: number) => (
    <li key={i} style={{ height: h }} className="mb-2 flex break-inside-avoid items-start rounded-lg bg-surface p-1.5 text-sm font-bold tabular-nums">
      {i + 1}
    </li>
  );
  let body;
  if (mode === "js") {
    // 카드마다 지금 가장 짧은 단에 붙인다 → 위쪽 줄은 왼→오 순서가 지켜진다
    const lanes: { h: number; items: [number, number][] }[] = Array.from({ length: cols }, () => ({ h: 0, items: [] }));
    BRICKS.forEach((h, i) => {
      const lane = lanes.reduce((a, b) => (b.h < a.h ? b : a));
      lane.items.push([h, i]);
      lane.h += h + 8;
    });
    body = (
      <div className="flex gap-2">
        {lanes.map((l, k) => (
          <ul key={k} className="flex-1">
            {l.items.map(([h, i]) => brick(h, i))}
          </ul>
        ))}
      </div>
    );
  } else if (mode === "columns") {
    body = (
      <ul style={{ columns: cols, columnGap: 8 }}>{BRICKS.map(brick)}</ul>
    );
  } else {
    body = (
      <ul className="grid items-start gap-x-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {BRICKS.map(brick)}
      </ul>
    );
  }
  const notes = tx.notes;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.method}
        value={mode}
        onChange={setMode}
        options={[
          ["js", tx.js],
          ["columns", "columns"],
          ["grid", tx.grid],
        ]}
      />
      <div className="mt-2 flex items-center gap-2">
        <label htmlFor={id} className="text-sm font-bold text-ink-muted">
          {tx.cols}
        </label>
        <select id={id} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="h-9 rounded-lg border border-line bg-surface px-2 text-sm">
          <option value={2}>{tx.colN(2)}</option>
          <option value={3}>{tx.colN(3)}</option>
        </select>
      </div>
      <div className="mt-3 min-h-60 rounded-xl bg-plate p-2" aria-label={tx.group} role="group">
        {body}
      </div>
      <p className="mt-2 min-h-8 text-xs text-ink-muted" aria-live="polite">
        {notes[mode]}
      </p>
    </div>
  );
}

const FP_TEXT = {
  ko: {
    plainText: [
      "이 서비스는 사진을 날짜별로 모아 주고 가족과 같은 앨범을 함께 쓸 수 있게 해 주며 휴대폰과 컴퓨터에서 이어 볼 수 있습니다.",
      "사진을 올리면 찍은 날짜와 장소를 읽어 자동으로 묶고, 비슷한 사진은 한 장만 대표로 보여 줍니다.",
      "요금은 무료로 시작하며 저장 공간이 모자라면 월 2,900원 요금제로 바꿀 수 있고 언제든 해지할 수 있습니다.",
      "가족 앨범에 초대하려면 앨범 설정에서 초대 링크를 만들어 보내면 됩니다.",
    ],
    formatted: [
      ["자동 정리", "찍은 날짜·장소로 사진을 묶어요."],
      ["가족 앨범", "초대 링크로 함께 써요."],
      ["요금", "무료로 시작, 모자라면 월 2,900원."],
      ["해지", "언제든 설정에서 바로."],
    ] as [string, string][],
    legend: "글 형식",
    plain: "서식 없는 글",
    format: "소제목·첫 단어",
    heat: "시선 자국 보기",
    notePlain: "위 두 줄만 가로로 읽고 나머지는 왼쪽 끝만 훑어요. 요금·해지 같은 중요한 말은 건너뛰어요.",
    noteFormatted: "왼쪽 첫 단어만 훑어도 뜻이 잡혀요. 소제목만 골라 읽는 '층 케이크' 읽기가 돼요.",
  },
  en: {
    plainText: [
      "This service gathers your photos by date, lets you share the same album with your family, and lets you pick up where you left off on your phone and computer.",
      "When you upload photos, it reads the date and place they were taken and groups them automatically, showing just one photo to represent similar shots.",
      "Pricing starts free, and if you run out of storage you can switch to the $2.90/month plan, which you can cancel at any time.",
      "To invite someone to a family album, create an invite link in the album settings and send it.",
    ],
    formatted: [
      ["Auto-organize", "Groups photos by date and place taken."],
      ["Family albums", "Share them with an invite link."],
      ["Pricing", "Start free; $2.90/month if you need more."],
      ["Cancel", "Any time, right in settings."],
    ] as [string, string][],
    legend: "Text format",
    plain: "Plain text",
    format: "Subheads · first words",
    heat: "Show gaze trail",
    notePlain: "People read only the top two lines across and scan just the left edge of the rest. Important words like pricing and cancellation get skipped.",
    noteFormatted: "Scanning just the first words on the left gets the meaning across. It becomes 'layer-cake' reading — picking out only the subheads.",
  },
};

/** F 패턴: 서식 없는 글 위에 시선 자국(위 두 줄 + 왼쪽 세로)을 겹쳐 보고, 소제목·첫 단어로 고친 글과 비교한다. */
export function FPattern({ locale = "ko" }: { locale?: Locale }) {
  const tx = FP_TEXT[locale];
  const PLAIN = tx.plainText;
  const FORMATTED = tx.formatted;
  const [mode, setMode] = useState<"plain" | "formatted">("plain");
  const [heat, setHeat] = useState(true);
  const plain = mode === "plain";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={mode}
        onChange={setMode}
        options={[
          ["plain", tx.plain],
          ["formatted", tx.format],
        ]}
      />
      <div className="relative mt-3 rounded-xl bg-plate p-3 text-xs leading-5">
        {plain ? (
          PLAIN.map((p) => (
            <p key={p} className="mb-2 last:mb-0">
              {p}
            </p>
          ))
        ) : (
          <ul className="space-y-1.5">
            {FORMATTED.map(([k, v]) => (
              <li key={k}>
                <strong className="text-sm">{k}</strong> — {v}
              </li>
            ))}
          </ul>
        )}
        {heat && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-3">
            {plain ? (
              <>
                <div className="absolute top-0 left-0 h-5 w-[95%] rounded bg-accent/25" />
                <div className="absolute top-14 left-0 h-5 w-[55%] rounded bg-accent/25" />
                <div className="absolute top-0 bottom-0 left-0 w-[14%] rounded bg-accent/25" />
              </>
            ) : (
              FORMATTED.map((f, i) => <div key={f[0]} className="absolute left-0 h-5 w-[22%] rounded bg-accent/25" style={{ top: i * 26 }} />)
            )}
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" aria-pressed={heat} onClick={() => setHeat(!heat)} className={secondaryBtn}>
          {tx.heat}
        </button>
      </div>
      <p className="mt-2 min-h-8 text-xs text-ink-muted" aria-live="polite">
        {plain ? tx.notePlain : tx.noteFormatted}
      </p>
    </div>
  );
}

const NAV_ICONS = ["⌂", "▤", "▦", "⚙"] as const;

const SIDEBAR_TEXT = {
  ko: {
    nav: ["홈", "주문", "상품", "설정"],
    collapse: "« 사이드바 접기",
    expand: "사이드바 펼치기",
    navLabel: "예시 주 메뉴",
    noteOpen: "메뉴가 본문 옆에 늘 붙어 있어요.",
    noteRail: "아이콘만 남은 레일 — 본문이 넓어졌어요(카드 3개씩).",
  },
  en: {
    nav: ["Home", "Orders", "Products", "Settings"],
    collapse: "« Collapse sidebar",
    expand: "Expand sidebar",
    navLabel: "Example main menu",
    noteOpen: "The menu always stays attached beside the content.",
    noteRail: "An icon-only rail — the content got wider (3 cards per row).",
  },
};

/** 사이드바 레이아웃: 접기 버튼(aria-expanded)으로 아이콘만 남은 레일로 줄인다. 메뉴는 본문을 덮지 않는다. */
export function SidebarLayout({ locale = "ko" }: { locale?: Locale }) {
  const tx = SIDEBAR_TEXT[locale];
  const NAV = tx.nav.map((name, i) => [name, NAV_ICONS[i]] as const);
  const id = useId();
  const [open, setOpen] = useState(true);
  const [curIdx, setCurIdx] = useState(0);
  const cur = tx.nav[curIdx];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex h-56 overflow-hidden rounded-xl border border-line">
        <div className={`flex shrink-0 flex-col gap-1 bg-plate p-2 ${open ? "w-36" : "w-14"}`}>
          <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="mb-1 h-9 rounded-lg border border-line bg-surface text-xs font-semibold">
            {open ? tx.collapse : "»"}
            {!open && <span className="sr-only">{tx.expand}</span>}
          </button>
          <nav id={id} aria-label={tx.navLabel}>
            <ul className="space-y-1">
              {NAV.map(([name, icon], i) => (
                <li key={name}>
                  <a
                    href={`#${name}`}
                    title={open ? undefined : name}
                    aria-current={cur === name ? "page" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setCurIdx(i);
                    }}
                    className={`flex h-9 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold text-ink-muted hover:bg-surface aria-[current=page]:bg-surface aria-[current=page]:text-accent ${open ? "" : "justify-center"}`}
                  >
                    <span aria-hidden="true">{icon}</span>
                    <span className={open ? "" : "sr-only"}>{name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="min-w-0 flex-1 bg-surface p-3">
          <p className="font-bold">{cur}</p>
          <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(${open ? 2 : 3}, 1fr)` }} aria-hidden="true">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-10 rounded-md bg-plate" />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2 text-xs text-ink-muted" aria-live="polite">
        {open ? tx.noteOpen : tx.noteRail}
      </p>
    </div>
  );
}

const SPANS: Record<number, [number, number]> = { 12: [8, 4], 8: [5, 3], 4: [4, 4] };

/** 그리드 시스템: 단 수(12·8·4)를 바꾸면 본문·옆 칸이 차지하는 단 수가 바뀐다. 단 보기로 기준선을 겹친다. */
const GRID_TEXT = {
  ko: {
    label: "단 수",
    opt: { 12: "12단 (데스크톱)", 8: "8단 (태블릿)", 4: "4단 (휴대폰)" } as Record<number, string>,
    toggle: "단 보기",
    header: (n: number) => `헤더 · ${n}단 전체`,
    main: (n: number) => `본문 · ${n}단`,
    side: (n: number) => `옆 칸 · ${n}단`,
    result: (cols: number, main: number, side: number, stacked: boolean) =>
      `${cols}단 그리드: 본문 ${main}단 + 옆 칸 ${side}단${stacked ? " — 한 줄에 다 안 들어가 아래로 쌓여요." : "."}`,
  },
  en: {
    label: "Columns",
    opt: { 12: "12 columns (desktop)", 8: "8 columns (tablet)", 4: "4 columns (phone)" } as Record<number, string>,
    toggle: "Show columns",
    header: (n: number) => `Header · all ${n} columns`,
    main: (n: number) => `Main · ${n} columns`,
    side: (n: number) => `Sidebar · ${n} columns`,
    result: (cols: number, main: number, side: number, stacked: boolean) =>
      `${cols}-column grid: main ${main} + sidebar ${side}${stacked ? " — they don't fit on one row, so they stack." : "."}`,
  },
};

export function GridSystem({ locale = "ko" }: { locale?: Locale }) {
  const tx = GRID_TEXT[locale];
  const id = useId();
  const [cols, setCols] = useState(12);
  const [lines, setLines] = useState(true);
  const [main, side] = SPANS[cols];
  const stacked = main + side > cols;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={id} className="text-sm font-bold text-ink-muted">
          {tx.label}
        </label>
        <select id={id} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="h-9 rounded-lg border border-line bg-surface px-2 text-sm">
          <option value={12}>{tx.opt[12]}</option>
          <option value={8}>{tx.opt[8]}</option>
          <option value={4}>{tx.opt[4]}</option>
        </select>
        <button type="button" aria-pressed={lines} onClick={() => setLines(!lines)} className={`${secondaryBtn} ml-auto`}>
          {tx.toggle}
        </button>
      </div>
      <div className="relative mt-3 rounded-xl bg-plate px-3 py-3">
        {lines && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 inset-y-0 grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {Array.from({ length: cols }, (_, i) => (
              <div key={i} className="bg-accent/15" />
            ))}
          </div>
        )}
        <div className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          <div className={`${box} col-span-full`}>{tx.header(cols)}</div>
          <div className={`${box} h-24`} style={{ gridColumn: `span ${main}` }}>
            {tx.main(main)}
          </div>
          <div className={`${box} h-24`} style={{ gridColumn: `span ${side}` }}>
            {tx.side(side)}
          </div>
        </div>
      </div>
      <p className="mt-2 text-xs text-ink-muted" aria-live="polite">
        {tx.result(cols, main, side, stacked)}
      </p>
    </div>
  );
}

const HOLY_TEXT = {
  ko: {
    legend: "화면 폭",
    wide: "넓은 화면",
    narrow: "좁은 화면",
    areas: { h: "header 헤더", n: "nav 메뉴", m: "main 본문", a: "aside 보조", f: "footer 푸터" },
    noteWide: "양옆은 고정 폭, 가운데 본문만 늘어나요. 푸터는 늘 맨 아래.",
    noteNarrow: "좁으면 문서 순서(헤더 → 메뉴 → 본문 → 보조 → 푸터)대로 한 단으로 쌓여요.",
  },
  en: {
    legend: "Screen width",
    wide: "Wide screen",
    narrow: "Narrow screen",
    areas: { h: "header", n: "nav", m: "main", a: "aside", f: "footer" },
    noteWide: "The side columns are fixed width; only the main content in the middle stretches. The footer always stays at the bottom.",
    noteNarrow: "When narrow, everything stacks in one column in source order (header → nav → main → aside → footer).",
  },
};

/** 성배 레이아웃: 헤더·메뉴·본문·보조·푸터. 좁은 화면이면 문서 순서대로 한 단으로 쌓인다. */
export function HolyGrailLayout({ locale = "ko" }: { locale?: Locale }) {
  const tx = HOLY_TEXT[locale];
  const [wide, setWide] = useState<"wide" | "narrow">("wide");
  const isWide = wide === "wide";
  const area = (name: string, label: string, cls = "") => (
    <div className={`flex items-center justify-center rounded-lg text-xs font-bold ${cls}`} style={{ gridArea: name }}>
      {label}
    </div>
  );
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={wide}
        onChange={setWide}
        options={[
          ["wide", tx.wide],
          ["narrow", tx.narrow],
        ]}
      />
      <div
        className={`mx-auto mt-3 grid h-60 gap-1.5 rounded-xl bg-plate p-2 ${isWide ? "" : "max-w-44"}`}
        style={
          isWide
            ? { gridTemplateColumns: "64px 1fr 64px", gridTemplateRows: "32px 1fr 32px", gridTemplateAreas: '"h h h" "n m a" "f f f"' }
            : { gridTemplateColumns: "1fr", gridTemplateRows: "28px 28px 1fr 28px 28px", gridTemplateAreas: '"h" "n" "m" "a" "f"' }
        }
      >
        {area("h", tx.areas.h, "bg-surface")}
        {area("n", tx.areas.n, "bg-accent-soft")}
        {area("m", tx.areas.m, "bg-surface")}
        {area("a", tx.areas.a, "bg-accent-soft")}
        {area("f", tx.areas.f, "bg-surface")}
      </div>
      <p className="mt-2 text-xs text-ink-muted" aria-live="polite">
        {isWide ? tx.noteWide : tx.noteNarrow}
      </p>
    </div>
  );
}

const LIST_DETAIL_TEXT = {
  ko: {
    mails: [
      { from: "택배", title: "오늘 도착 예정", body: "주문하신 상품이 오늘 오후 2–4시에 도착해요." },
      { from: "은행", title: "11월 거래 내역", body: "11월 카드 사용 내역을 확인해 보세요." },
      { from: "민지", title: "주말 약속", body: "토요일 11시에 시장 앞에서 만나요!" },
      { from: "도서관", title: "반납 안내", body: "빌린 책 2권의 반납일이 이틀 남았어요." },
    ],
    legend: "화면 폭",
    wide: "넓은 화면",
    narrow: "좁은 화면",
    inbox: "받은 메일",
    back: "← 목록",
    empty: "왼쪽에서 메일을 고르세요.",
    from: "보낸 사람: ",
  },
  en: {
    mails: [
      { from: "Delivery", title: "Arriving today", body: "Your order arrives today between 2 and 4 PM." },
      { from: "Bank", title: "November transactions", body: "Check your card activity for November." },
      { from: "Hana Kim", title: "Weekend plans", body: "Let's meet at the market entrance at 11 on Saturday!" },
      { from: "Library", title: "Return reminder", body: "The 2 books you borrowed are due in two days." },
    ],
    legend: "Screen width",
    wide: "Wide screen",
    narrow: "Narrow screen",
    inbox: "Inbox",
    back: "← List",
    empty: "Select a message on the left.",
    from: "From: ",
  },
};

/** 마스터-디테일: 넓으면 목록 | 상세를 나란히, 좁으면 하나씩. 좁은 화면에서 고르면 상세 제목으로, 돌아오면 고른 항목으로 초점. */
export function ListDetail({ locale = "ko" }: { locale?: Locale }) {
  const tx = LIST_DETAIL_TEXT[locale];
  const MAILS = tx.mails;
  const [wide, setWide] = useState<"wide" | "narrow">("wide");
  const [sel, setSel] = useState<number | null>(null);
  const [detail, setDetail] = useState(false); // 좁은 화면에서 상세를 보고 있는지
  const heading = useRef<HTMLHeadingElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const returning = useRef(false);
  const isWide = wide === "wide";
  const showList = isWide || !detail;
  const showDetail = isWide || detail;

  useEffect(() => {
    if (returning.current && sel !== null) items.current[sel]?.focus();
    returning.current = false;
  }, [detail, sel]);

  const pick = (i: number) => {
    setSel(i);
    if (!isWide) {
      setDetail(true);
      requestAnimationFrame(() => heading.current?.focus());
    }
  };
  const back = () => {
    returning.current = true;
    setDetail(false);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={wide}
        onChange={setWide}
        options={[
          ["wide", tx.wide],
          ["narrow", tx.narrow],
        ]}
      />
      <div className={`mx-auto mt-3 flex h-56 overflow-hidden rounded-xl border border-line ${isWide ? "" : "max-w-56"}`}>
        {showList && (
          <ul aria-label={tx.inbox} className={`shrink-0 overflow-y-auto bg-plate p-1.5 ${isWide ? "w-40 border-r border-line" : "w-full"}`}>
            {MAILS.map((m, i) => (
              <li key={m.title}>
                <button
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  type="button"
                  aria-current={sel === i ? "true" : undefined}
                  onClick={() => pick(i)}
                  className="mb-1 w-full rounded-lg px-2 py-1.5 text-left text-xs hover:bg-surface aria-[current=true]:bg-accent aria-[current=true]:text-accent-ink"
                >
                  <span className="block font-bold">{m.from}</span>
                  <span className="block truncate">{m.title}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        {showDetail && (
          <div className="min-w-0 flex-1 bg-surface p-3">
            {!isWide && (
              <button type="button" onClick={back} className="mb-2 h-8 rounded-lg border border-line px-2 text-xs font-semibold">
                {tx.back}
              </button>
            )}
            {sel === null ? (
              <p className="text-sm text-ink-muted">{tx.empty}</p>
            ) : (
              <>
                <h4 ref={heading} tabIndex={-1} className="font-bold outline-none">
                  {MAILS[sel].title}
                </h4>
                <p className="text-xs text-ink-muted">
                  {tx.from}
                  {MAILS[sel].from}
                </p>
                <p className="mt-2 text-sm">{MAILS[sel].body}</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const FIELDS = [
  ["text", "name"],
  ["email", "email"],
  ["tel", "tel"],
  ["password", "new-password"],
] as const;

const SINGLE_FORM_TEXT = {
  ko: {
    labels: ["이름", "이메일", "휴대폰 번호", "비밀번호"],
    legend: "배치",
    one: "한 단",
    two: "두 단",
    submit: "가입하기",
    sent: "가입하기를 눌렀어요(예시라 저장되지 않아요).",
    noteOne: "번호 순서 = 위에서 아래 = Tab 순서. 눈이 한 줄로만 내려가요.",
    noteTwo: "두 단이면 눈이 1 → 2 → 3 → 4로 좌우를 오가고, 오른쪽 칸을 건너뛰기 쉬워요.",
  },
  en: {
    labels: ["Name", "Email", "Phone number", "Password"],
    legend: "Layout",
    one: "One column",
    two: "Two columns",
    submit: "Sign up",
    sent: "You pressed Sign up (it's an example, so nothing is saved).",
    noteOne: "Number order = top to bottom = Tab order. Your eyes move straight down one line.",
    noteTwo: "With two columns, your eyes zigzag 1 → 2 → 3 → 4 left and right, and it's easy to skip a right-hand field.",
  },
};

/** 한 단 폼: 같은 칸을 한 단 ↔ 두 단으로 바꿔 Tab·시선 순서(번호)를 비교한다. */
export function SingleColumnForm({ locale = "ko" }: { locale?: Locale }) {
  const x = SINGLE_FORM_TEXT[locale];
  const id = useId();
  const [mode, setMode] = useState<"one" | "two">("one");
  const [sent, setSent] = useState(false);
  const one = mode === "one";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={x.legend}
        value={mode}
        onChange={(v) => {
          setMode(v);
          setSent(false);
        }}
        options={[
          ["one", x.one],
          ["two", x.two],
        ]}
      />
      <form
        className={`mx-auto mt-3 grid gap-3 rounded-xl bg-plate p-3 ${one ? "max-w-64 grid-cols-1" : "grid-cols-2"}`}
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        {FIELDS.map(([type, ac], i) => (
          <div key={x.labels[i]} className="min-w-0">
            <label htmlFor={`${id}-${i}`} className="flex items-center gap-1 text-xs font-bold text-ink-muted">
              <span aria-hidden="true" className="grid size-4 place-items-center rounded-full bg-accent text-[10px] text-accent-ink">
                {i + 1}
              </span>
              {x.labels[i]}
            </label>
            <input id={`${id}-${i}`} type={type} autoComplete={ac} className="mt-1 h-9 w-full rounded-lg border border-line bg-surface px-2 text-sm" />
          </div>
        ))}
        <button type="submit" className={`h-9 justify-self-start rounded-lg bg-accent px-4 text-sm font-semibold text-accent-ink ${one ? "" : "col-span-2"}`}>
          {x.submit}
        </button>
      </form>
      <p role="status" className="mt-2 min-h-8 text-xs text-ink-muted">
        {sent
          ? x.sent
          : one
            ? x.noteOne
            : x.noteTwo}
      </p>
    </div>
  );
}

const FOOTER_TEXT = {
  ko: {
    groups: [
      ["회사", ["소개", "채용"]],
      ["도움말", ["고객센터", "자주 묻는 질문"]],
      ["약관", ["이용약관", "개인정보 처리방침"]],
    ] as [string, string[]][],
    simpleLinks: ["이용약관", "개인정보 처리방침", "고객센터"],
    legend: "푸터 모양",
    simple: "간단형",
    map: "사이트 지도형",
    badge: "푸터",
    navLabel: (g: string) => `푸터 ${g}`,
    links: "푸터 링크",
    bottom: "고객센터 1588-0000 · © 2026 모아",
  },
  en: {
    groups: [
      ["Company", ["About", "Careers"]],
      ["Help", ["Customer service", "FAQ"]],
      ["Legal", ["Terms of Use", "Privacy Policy"]],
    ] as [string, string[]][],
    simpleLinks: ["Terms of Use", "Privacy Policy", "Customer service"],
    legend: "Footer style",
    simple: "Simple",
    map: "Sitemap",
    badge: "Footer",
    navLabel: (g: string) => `Footer ${g}`,
    links: "Footer links",
    bottom: "Support 1-800-555-0100 · © 2026 Moa",
  },
};

/** 푸터: 페이지 맨 아래 정보 구역. 간단형 ↔ 사이트 지도형을 바꿔 본다. */
export function Footer({ locale = "ko" }: { locale?: Locale }) {
  const tx = FOOTER_TEXT[locale];
  const GROUPS = tx.groups;
  const [kind, setKind] = useState<"simple" | "map">("map");
  const link = "rounded text-xs text-ink-muted underline-offset-2 hover:underline";
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={kind}
        onChange={setKind}
        options={[
          ["simple", tx.simple],
          ["map", tx.map],
        ]}
      />
      <div className="mt-3 overflow-hidden rounded-xl border border-line">
        <div className="bg-surface p-3" aria-hidden="true">
          <div className="h-3 w-1/3 rounded bg-plate" />
          <div className="mt-2 h-2 w-full rounded bg-plate" />
          <div className="mt-1.5 h-2 w-4/5 rounded bg-plate" />
        </div>
        {/* 조작 UI는 <section> 안이라 이 footer는 contentinfo 랜드마크가 되지 않는다 — 실제 사이트에선 <body> 바로 아래 */}
        <footer className="relative bg-plate p-3 outline-2 -outline-offset-4 outline-accent outline-dashed">
          <span className="absolute top-1 right-2 rounded-b-md bg-accent px-2 text-xs font-bold text-accent-ink">{tx.badge}</span>
          {kind === "map" ? (
            <div className="grid grid-cols-3 gap-2">
              {GROUPS.map(([g, ls]) => (
                <nav key={g} aria-label={tx.navLabel(g)}>
                  <p className="text-xs font-bold">{g}</p>
                  <ul className="mt-1 space-y-0.5">
                    {ls.map((l) => (
                      <li key={l}>
                        <a href={`#${l}`} onClick={(e) => e.preventDefault()} className={link}>
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          ) : (
            <nav aria-label={tx.links} className="flex flex-wrap gap-3">
              {tx.simpleLinks.map((l) => (
                <a key={l} href={`#${l}`} onClick={(e) => e.preventDefault()} className={link}>
                  {l}
                </a>
              ))}
            </nav>
          )}
          <p className="mt-3 text-xs text-ink-muted">{tx.bottom}</p>
        </footer>
      </div>
    </div>
  );
}

const SHELF = ["머그컵", "텀블러", "컵받침", "접시", "냄비", "도마", "수저", "주전자", "앞치마", "행주"];

const HSCROLL_TEXT = {
  ko: {
    shelf: SHELF,
    legend: "스냅",
    on: "카드에 딱 멈춤",
    off: "아무 데나 멈춤",
    region: "최근 본 상품 (옆으로 스크롤)",
    prev: "이전 상품",
    next: "다음 상품",
    keys: "목록에 초점을 두고 ←/→로도 밀 수 있어요.",
  },
  en: {
    shelf: ["Mug", "Tumbler", "Coaster", "Plate", "Pot", "Cutting board", "Cutlery", "Kettle", "Apron", "Dish towel"],
    legend: "Snap",
    on: "Stops on a card",
    off: "Stops anywhere",
    region: "Recently viewed (scroll sideways)",
    prev: "Previous item",
    next: "Next item",
    keys: "You can also focus the list and scroll it with ←/→.",
  },
};

/** 가로 스크롤 목록: 스크롤 스냅 켜고 끄기, 이전·다음 버튼(카드 하나씩), 영역에 초점을 두면 ←/→로 밀린다. */
export function HorizontalScroll({ locale = "ko" }: { locale?: Locale }) {
  const tx = HSCROLL_TEXT[locale];
  const [snap, setSnap] = useState<"on" | "off">("on");
  const [pos, setPos] = useState({ first: 1, last: 3, start: true, end: false });
  const scroller = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = scroller.current!;
    const update = () => {
      const box = el.getBoundingClientRect();
      const lis = [...el.querySelectorAll("li")];
      const vis = lis.map((li, i) => [i, li.getBoundingClientRect()] as const).filter(([, r]) => r.right > box.left + 4 && r.left < box.right - 4);
      setPos({ first: (vis[0]?.[0] ?? 0) + 1, last: (vis.at(-1)?.[0] ?? 0) + 1, start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, []);

  const move = (dir: number) => scroller.current?.scrollBy({ left: dir * 108, behavior: reduced ? "auto" : "smooth" });

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={snap}
        onChange={setSnap}
        options={[
          ["on", tx.on],
          ["off", tx.off],
        ]}
      />
      <div
        ref={scroller}
        tabIndex={0}
        role="region"
        aria-label={tx.region}
        className={`mt-3 overflow-x-auto rounded-xl bg-plate p-3 ${snap === "on" ? "snap-x snap-mandatory" : ""}`}
        style={{ scrollPaddingInline: 12 }}
      >
        <ul className="flex w-max gap-3">
        {tx.shelf.map((s, i) => (
          <li key={s} className="w-24 shrink-0 snap-start overflow-hidden rounded-xl border border-line bg-surface">
            <div aria-hidden="true" className="aspect-square bg-accent-soft" />
            <p className="px-2 py-1 text-xs font-semibold">
              {i + 1}. {s}
            </p>
          </li>
        ))}
        </ul>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" aria-label={tx.prev} disabled={pos.start} onClick={() => move(-1)} className={`${secondaryBtn} disabled:opacity-40`}>
          ‹
        </button>
        <button type="button" aria-label={tx.next} disabled={pos.end} onClick={() => move(1)} className={`${secondaryBtn} disabled:opacity-40`}>
          ›
        </button>
        <p className="text-xs text-ink-muted tabular-nums" aria-live="polite">
          {pos.first}–{pos.last} / {tx.shelf.length}
        </p>
      </div>
      <p className="mt-1 text-xs text-ink-muted">{tx.keys}</p>
    </div>
  );
}
