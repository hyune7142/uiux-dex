"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { Status, field, labelCls } from "./Inputs";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 콘텐츠 묶음(T-07 묶음 3)의 조작 UI. 실제 저장·전송·업로드 없이 체험만 한다.

const smallBtn = "h-8 rounded-lg px-2 text-xs font-semibold hover:bg-plate";

/* ───────── 트리 표 ───────── */

type FileRow = { name: string; kind: string; size: string; children?: FileRow[] };
const TREE_GRID_TEXT: Record<Locale, { project: FileRow[]; cols: readonly string[]; label: string; hint: string }> = {
  ko: {
    project: [
      {
        name: "기획",
        kind: "폴더",
        size: "2개 항목",
        children: [
          { name: "요구사항.pdf", kind: "PDF", size: "1.2MB" },
          { name: "일정.xlsx", kind: "엑셀", size: "48KB" },
        ],
      },
      {
        name: "디자인",
        kind: "폴더",
        size: "2개 항목",
        children: [
          { name: "아이콘", kind: "폴더", size: "1개 항목", children: [{ name: "홈.svg", kind: "SVG", size: "3KB" }] },
          { name: "시안.fig", kind: "피그마", size: "8.4MB" },
        ],
      },
      { name: "README.md", kind: "마크다운", size: "2KB" },
    ],
    cols: ["이름", "종류", "크기"],
    label: "프로젝트 파일",
    hint: "표에 Tab 한 번. ↑/↓ 줄, → 펼치기·칸으로, ← 접기·줄로, Home/End.",
  },
  en: {
    project: [
      {
        name: "Planning",
        kind: "Folder",
        size: "2 items",
        children: [
          { name: "requirements.pdf", kind: "PDF", size: "1.2MB" },
          { name: "schedule.xlsx", kind: "Excel", size: "48KB" },
        ],
      },
      {
        name: "Design",
        kind: "Folder",
        size: "2 items",
        children: [
          { name: "Icons", kind: "Folder", size: "1 item", children: [{ name: "home.svg", kind: "SVG", size: "3KB" }] },
          { name: "mockup.fig", kind: "Figma", size: "8.4MB" },
        ],
      },
      { name: "README.md", kind: "Markdown", size: "2KB" },
    ],
    cols: ["Name", "Kind", "Size"],
    label: "Project files",
    hint: "One Tab into the table. ↑/↓ rows, → expands or moves into cells, ← collapses or returns to the row, Home/End.",
  },
};
type VisibleRow = { path: string; node: FileRow; level: number; pos: number; setSize: number };

/** 트리 표: APG treegrid(줄 초점 + 칸 초점). ←/→·↑/↓·Home/End·Ctrl+Home/End. Page Up/Down·고르기 키는 넣지 않았다. */
export function TreeGrid({ locale = "ko" }: { locale?: Locale }) {
  const x = TREE_GRID_TEXT[locale];
  const PROJECT = x.project;
  const COLS = x.cols;
  const [open, setOpen] = useState<Set<string>>(() => new Set([PROJECT[0].name]));
  // col -1 = 줄에 초점, 0~2 = 그 칸에 초점
  const [focus, setFocus] = useState({ path: PROJECT[0].name, col: -1 });
  const refs = useRef(new Map<string, HTMLElement | null>());
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) refs.current.get(`${focus.path}|${focus.col}`)?.focus();
    moved.current = false;
  }, [focus]);

  const rows: VisibleRow[] = [];
  const walk = (nodes: FileRow[], parent: string | null, level: number) =>
    nodes.forEach((node, i) => {
      const path = parent ? `${parent}/${node.name}` : node.name;
      rows.push({ path, node, level, pos: i + 1, setSize: nodes.length });
      if (node.children && open.has(path)) walk(node.children, path, level + 1);
    });
  walk(PROJECT, null, 1);

  const go = (path: string, col: number) => {
    moved.current = true;
    setFocus({ path, col });
  };
  const toggle = (path: string, to: boolean) => setOpen((s) => (to ? new Set(s).add(path) : new Set([...s].filter((p) => p !== path))));

  const onKey = (e: KeyboardEvent) => {
    const i = rows.findIndex((r) => r.path === focus.path);
    const r = rows[i];
    const { col } = focus;
    const isParent = !!r.node.children;
    const isOpen = isParent && open.has(r.path);
    const onRow = col === -1;
    const last = rows.length - 1;
    const ctrl = e.ctrlKey || e.metaKey;
    const act: Record<string, () => void> = {
      ArrowRight: () => {
        if (onRow) return isParent && !isOpen ? toggle(r.path, true) : go(r.path, 0);
        if (col < COLS.length - 1) go(r.path, col + 1);
      },
      ArrowLeft: () => {
        if (onRow) return isOpen ? toggle(r.path, false) : undefined; // 닫힌 줄·하위 줄 없는 줄은 그대로(APG)
        go(r.path, col - 1); // 첫 칸이면 col -1 = 줄로
      },
      ArrowDown: () => i < last && go(rows[i + 1].path, col),
      ArrowUp: () => i > 0 && go(rows[i - 1].path, col),
      Home: () => (ctrl || onRow ? go(rows[0].path, col) : go(r.path, 0)),
      End: () => (ctrl || onRow ? go(rows[last].path, col) : go(r.path, COLS.length - 1)),
    };
    if (act[e.key]) {
      e.preventDefault();
      act[e.key]();
    }
  };

  const tab = (path: string, col: number) => (focus.path === path && focus.col === col ? 0 : -1);
  const ref = (path: string, col: number) => (el: HTMLElement | null) => {
    refs.current.set(`${path}|${col}`, el);
  };
  const ring = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent";

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <table role="treegrid" aria-label={x.label} onKeyDown={onKey} className="w-full table-fixed border-collapse text-sm">
        <thead>
          <tr role="row" className="border-b border-line text-left text-ink-muted">
            {COLS.map((c, i) => (
              <th key={c} role="columnheader" scope="col" className={`py-2 font-semibold ${i === 0 ? "w-[48%] pl-2" : ""}`}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const isOpen = open.has(r.path);
            return (
              <tr
                key={r.path}
                ref={ref(r.path, -1)}
                role="row"
                aria-level={r.level}
                aria-posinset={r.pos}
                aria-setsize={r.setSize}
                aria-expanded={r.node.children ? isOpen : undefined}
                tabIndex={tab(r.path, -1)}
                onClick={() => {
                  setFocus({ path: r.path, col: -1 });
                  if (r.node.children) toggle(r.path, !isOpen);
                }}
                className={`cursor-pointer border-b border-line last:border-0 hover:bg-plate ${ring}`}
              >
                {[r.node.name, r.node.kind, r.node.size].map((text, c) => (
                  <td
                    key={c}
                    ref={ref(r.path, c)}
                    role="gridcell"
                    tabIndex={tab(r.path, c)}
                    className={`h-10 truncate pr-2 ${c === 0 ? "font-semibold" : "text-ink-muted"} ${ring}`}
                    style={c === 0 ? { paddingLeft: 8 + (r.level - 1) * 18 } : undefined}
                  >
                    {c === 0 && (
                      <span aria-hidden="true" className="inline-block w-4 text-ink-muted">
                        {r.node.children ? (isOpen ? "▾" : "▸") : ""}
                      </span>
                    )}
                    {text}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-3 text-sm text-ink-muted">{x.hint}</p>
    </div>
  );
}

/* ───────── 차트 ───────── */

const STEP_COUNTS = [6200, 8400, 7100, 12400, 9800, 4300, 5600];
const CHART_TEXT = {
  ko: {
    days: ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"],
    title: "지난주 걸음 수",
    top: (day: string, n: string) => `${day}이 ${n}걸음으로 가장 많았어요`, // 화면은 아래 JSX를 그대로 쓴다(글 조각 구조 유지)
    desc: "세로 막대 차트. 가로축은 요일(월요일부터 일요일), 세로축은 걸음 수 0부터 15,000까지.",
    unit: "걸음",
    bar: (day: string, n: string) => `${day} ${n}걸음`,
    hint: "막대에 Tab, ←/→로 다른 요일의 값을 봐요.",
  },
  en: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    title: "Steps last week",
    top: (day: string, n: string) => `${day} was the busiest day, with ${n} steps`,
    desc: "Vertical bar chart. The x-axis shows the days of the week (Monday to Sunday); the y-axis shows steps from 0 to 15,000.",
    unit: " steps",
    bar: (day: string, n: string) => `${day}, ${n} steps`,
    hint: "Tab to a bar, then use ←/→ to see the other days' values.",
  },
};
const MAX = 15000;
const TICKS = [15000, 10000, 5000, 0];
const fmt = (n: number) => n.toLocaleString("ko-KR");

/** 차트: 제목·부제로 핵심을 요약하고(애플 HIG), 막대마다 이름을 준다. ←/→·Home/End로 막대를 옮기는 것은 이 사전의 체험. */
export function Chart({ locale = "ko" }: { locale?: Locale }) {
  const x = CHART_TEXT[locale];
  const STEPS = x.days.map((d, i) => [d, STEP_COUNTS[i]] as [string, number]);
  const id = useId();
  const [sel, setSel] = useState(3);
  const bars = useRef<(HTMLDivElement | null)[]>([]);
  const top = STEPS.reduce((a, b) => (b[1] > a[1] ? b : a));
  const pick = (i: number) => {
    setSel(i);
    bars.current[i]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const next = { ArrowRight: Math.min(sel + 1, STEPS.length - 1), ArrowLeft: Math.max(sel - 1, 0), Home: 0, End: STEPS.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pick(next);
  };
  return (
    <figure className={`${panel} mx-auto max-w-md`}>
      <figcaption>
        <h4 id={`${id}-t`} className="text-base font-bold">
          {x.title}
        </h4>
        <p className="text-sm text-ink-muted">
          {locale === "ko" ? (
            <>
              {top[0]}이 {fmt(top[1])}걸음으로 가장 많았어요
            </>
          ) : (
            x.top(top[0], fmt(top[1]))
          )}
        </p>
      </figcaption>
      <p id={`${id}-d`} className="sr-only">
        {x.desc}
      </p>
      <p className="mt-3 h-5 text-sm font-semibold" aria-hidden="true">
        {STEPS[sel][0]} {fmt(STEPS[sel][1])}
        {x.unit}
      </p>
      <div className="mt-2 flex gap-2">
        <div aria-hidden="true" className="flex h-44 flex-col justify-between text-right text-[11px] text-ink-muted">
          {TICKS.map((t) => (
            <span key={t} className="-my-1.5 leading-3">
              {fmt(t)}
            </span>
          ))}
        </div>
        <div className="relative flex-1">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-44 flex-col justify-between">
            {TICKS.map((t) => (
              <div key={t} className="border-t border-line" />
            ))}
          </div>
          <div role="group" aria-labelledby={`${id}-t`} aria-describedby={`${id}-d`} onKeyDown={onKey} className="relative flex h-44 items-end justify-between gap-1.5">
            {STEPS.map(([day, n], i) => (
              <div
                key={day}
                ref={(el) => {
                  bars.current[i] = el;
                }}
                role="img"
                aria-label={x.bar(day, fmt(n))}
                tabIndex={sel === i ? 0 : -1}
                onClick={() => pick(i)}
                style={{ height: `${(n / MAX) * 100}%` }}
                className={`flex-1 cursor-pointer rounded-t-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${sel === i ? "bg-accent" : "bg-ink-muted/45"}`}
              />
            ))}
          </div>
          <div aria-hidden="true" className="mt-1 flex justify-between gap-1.5 text-center text-xs text-ink-muted">
            {STEPS.map(([day]) => (
              <span key={day} className="flex-1">
                {day[0]}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-sm text-ink-muted">{x.hint}</p>
    </figure>
  );
}

/* ───────── 키보드 키 표시 ───────── */

const Kbd = ({ children }: { children: ReactNode }) => (
  <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-b-2 border-line bg-surface px-1.5 font-mono text-xs font-semibold text-ink">
    {children}
  </kbd>
);
type Os = "win" | "mac";
const SHORTCUTS = [
  { id: "k", action: "검색 열기", keys: (os: Os) => [os === "mac" ? "Cmd" : "Ctrl", "K"], hit: (e: KeyboardEvent, os: Os) => (os === "mac" ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === "k" },
  { id: "enter", action: "메시지 보내기", keys: (os: Os) => [os === "mac" ? "Cmd" : "Ctrl", "Enter"], hit: (e: KeyboardEvent, os: Os) => (os === "mac" ? e.metaKey : e.ctrlKey) && e.key === "Enter" },
  { id: "help", action: "단축키 도움말", keys: () => ["Shift", "?"], hit: (e: KeyboardEvent) => e.shiftKey && e.key === "?" },
];

const KBD_TEXT = {
  ko: {
    actions: { k: "검색 열기", enter: "메시지 보내기", help: "단축키 도움말" } as Record<string, string>,
    hit: (keys: string, action: string) => `${keys} — ${action} (체험)`,
    os: "키 이름",
    title: "키보드 단축키",
    tryLabel: "단축키 연습 칸",
    placeholder: "여기를 누르고 단축키를 눌러 보세요",
  },
  en: {
    actions: { k: "Open search", enter: "Send message", help: "Shortcut help" } as Record<string, string>,
    hit: (keys: string, action: string) => `${keys} — ${action} (demo)`,
    os: "Key names",
    title: "Keyboard shortcuts",
    tryLabel: "Shortcut practice field",
    placeholder: "Click here, then press a shortcut",
  },
};

/** 키보드 키 표시: 제목 + 동작 이름과 함께 단축키를 <kbd>로(폴라리스). 연습 칸에서 누르면 어느 줄인지 알려 주는 것은 이 사전의 체험. */
export function KeyboardKey({ locale = "ko" }: { locale?: Locale }) {
  const tx = KBD_TEXT[locale];
  const id = useId();
  const [os, setOs] = useState<Os>("win");
  const [hit, setHit] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const s = SHORTCUTS.find((x) => x.hit(e, os));
    if (!s) return;
    e.preventDefault();
    setHit(s.id);
    setMsg(tx.hit(s.keys(os).join(" + "), tx.actions[s.id]));
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset className="flex gap-4 text-sm">
        <legend className="sr-only">{tx.os}</legend>
        {(["win", "mac"] as const).map((o) => (
          <label key={o} className="flex items-center gap-1.5">
            <input type="radio" name={`${id}-os`} checked={os === o} onChange={() => setOs(o)} className="size-4 accent-[var(--accent)]" />
            {o === "win" ? "Windows" : "Mac"}
          </label>
        ))}
      </fieldset>
      <h4 id={`${id}-t`} className="mt-3 text-base font-bold">
        {tx.title}
      </h4>
      <ul aria-labelledby={`${id}-t`} className="mt-2 space-y-1.5">
        {SHORTCUTS.map((s) => (
          <li key={s.id} data-hit={hit === s.id || undefined} className="flex items-center justify-between gap-3 rounded-lg px-2 py-1 data-hit:bg-accent-soft">
            <span className="text-sm">{tx.actions[s.id]}</span>
            <span className="flex items-center gap-1 text-xs text-ink-muted">
              {s.keys(os).map((k, i) => (
                <span key={k} className="flex items-center gap-1">
                  {i > 0 && "+"}
                  <Kbd>{k}</Kbd>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
      <label htmlFor={`${id}-try`} className={`${labelCls} mt-4`}>
        {tx.tryLabel}
      </label>
      <input id={`${id}-try`} readOnly onKeyDown={onKey} placeholder={tx.placeholder} className={`${field} mt-1`} />
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 동영상 재생기 ───────── */

const CUES = ["[소리 없음] 손가락이 '저장' 버튼으로 가요.", "'저장됐어요' 토스트가 아래에 떠요.", "토스트가 저절로 사라져요."];

const VIDEO_TEXT = {
  ko: {
    cues: CUES,
    title: "토스트 사용법",
    lang: "ko",
    langLabel: "한국어",
    vtt: "/captions/toast.vtt",
    cc: "자막",
    note: "체험 영상에는 소리가 없어 자막에 화면 설명을 넣었어요.",
    transcript: "대본 보기",
  },
  en: {
    cues: ["[No sound] A finger moves to the 'Save' button.", "A 'Saved' toast appears at the bottom.", "The toast goes away on its own."],
    title: "How to use a toast",
    lang: "en",
    langLabel: "English",
    vtt: "/captions/toast.en.vtt",
    cc: "Captions",
    note: "The demo video has no sound, so the captions describe what's on screen.",
    transcript: "Show transcript",
  },
};

/** 동영상 재생기: <video controls> + <track kind="captions">(MDN), 대본은 <details>. 자막 버튼은 textTracks의 mode를 바꾼다. */
export function VideoPlayer({ locale = "ko" }: { locale?: Locale }) {
  const tx = VIDEO_TEXT[locale];
  const id = useId();
  const video = useRef<HTMLVideoElement>(null);
  const [cc, setCc] = useState(true);
  const toggleCc = () => {
    const track = video.current?.textTracks[0];
    if (track) track.mode = cc ? "hidden" : "showing";
    setCc(!cc);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <h4 id={`${id}-t`} className="text-base font-bold">
        {tx.title}
      </h4>
      <video
        ref={video}
        aria-labelledby={`${id}-t`}
        controls
        playsInline
        preload="metadata"
        poster="/previews/toast-light.webp"
        className="mt-2 aspect-[8/5] w-full rounded-xl bg-plate"
      >
        <source src="/previews/toast-light.mp4" type="video/mp4" />
        <track kind="captions" srcLang={tx.lang} label={tx.langLabel} src={tx.vtt} default />
      </video>
      <div className="mt-2 flex items-center gap-2">
        <button type="button" aria-pressed={cc} onClick={toggleCc} className={`${secondaryBtn} aria-pressed:border-accent aria-pressed:text-accent`}>
          {tx.cc}
        </button>
        <span className="text-xs text-ink-muted">{tx.note}</span>
      </div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-semibold text-accent">{tx.transcript}</summary>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-ink-muted">
          {tx.cues.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ol>
      </details>
    </div>
  );
}

/* ───────── 인용문 ───────── */

const MDN_BLOCKQUOTE = "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/blockquote";
const MDN_TEXT = "The <blockquote> HTML element indicates that the enclosed text is an extended quotation.";

const QUOTE_TEXT = {
  ko: { shape: "인용 모양", inline: "줄 안 인용 <q>", block: "블록 인용 <blockquote>", pre: "MDN은 blockquote를", post: "라고 설명해요." },
  en: { shape: "Quote style", inline: "Inline quote <q>", block: "Block quote <blockquote>", pre: "MDN describes blockquote like this:", post: "" },
};

/** 인용문: <figure> + <blockquote cite> + 바깥 <figcaption>(MDN), 줄 안 인용은 <q>. 인용한 글은 MDN 문서의 실제 첫 문장. */
export function Quote({ locale = "ko" }: { locale?: Locale }) {
  const tx = QUOTE_TEXT[locale];
  const id = useId();
  const [inline, setInline] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset className="flex gap-4 text-sm">
        <legend className="sr-only">{tx.shape}</legend>
        {[false, true].map((v) => (
          <label key={String(v)} className="flex items-center gap-1.5">
            <input type="radio" name={`${id}-k`} checked={inline === v} onChange={() => setInline(v)} className="size-4 accent-[var(--accent)]" />
            {v ? tx.inline : tx.block}
          </label>
        ))}
      </fieldset>
      {inline ? (
        <p className="mt-4 leading-7">
          {tx.pre}{" "}
          <q lang="en" cite={MDN_BLOCKQUOTE}>
            {MDN_TEXT}
          </q>
          {tx.post}
        </p>
      ) : (
        <figure className="mt-4">
          <blockquote lang="en" cite={MDN_BLOCKQUOTE} className="relative border-l-4 border-accent py-1 pl-4 text-lg leading-7 font-semibold">
            <span aria-hidden="true" className="absolute -top-3 right-0 text-5xl leading-none text-line">
              &ldquo;
            </span>
            <p>{MDN_TEXT}</p>
          </blockquote>
          <figcaption className="mt-2 pl-5 text-sm text-ink-muted">
            — MDN, <cite>&lt;blockquote&gt;: The Block Quotation element</cite>
          </figcaption>
        </figure>
      )}
    </div>
  );
}

/* ───────── 첨부 파일 ───────── */

type Att = { id: number; name: string; meta: string; icon: string; state: "done" | "uploading" | "error"; pct: number };
const startOf = (names: readonly [string, string, string]): Att[] => [
  { id: 1, name: names[0], meta: "PDF · 2.4MB", icon: "📄", state: "done", pct: 100 },
  { id: 2, name: names[1], meta: "JPG · 3.1MB", icon: "🖼", state: "uploading", pct: 64 },
  { id: 3, name: names[2], meta: "PNG · 1.8MB", icon: "🖼", state: "error", pct: 0 },
];
const ATTACHMENT_TEXT = {
  ko: {
    files: ["견적서.pdf", "현장 사진.jpg", "계약서 스캔.png"] as const,
    removed: (n: string) => `${n}을(를) 뺐어요`,
    retrying: (n: string) => `${n}을(를) 다시 올려요`,
    uploading: (p: number) => `올리는 중 · ${p}%`,
    failed: "연결이 끊겨 올리지 못했어요",
    list: "붙인 파일",
    open: (n: string) => `${n} 열기`,
    opened: (n: string) => `${n}을(를) 열어요 (체험)`,
    retryLabel: (n: string) => `${n} 다시 시도`,
    retry: "다시 시도",
    remove: (n: string) => `${n} 빼기`,
    message: "메시지",
  },
  en: {
    files: ["quote.pdf", "site-photo.jpg", "contract-scan.png"] as const,
    removed: (n: string) => `Removed ${n}`,
    retrying: (n: string) => `Uploading ${n} again`,
    uploading: (p: number) => `Uploading · ${p}%`,
    failed: "Connection lost, couldn't upload",
    list: "Attached files",
    open: (n: string) => `Open ${n}`,
    opened: (n: string) => `Opening ${n} (demo)`,
    retryLabel: (n: string) => `Retry ${n}`,
    retry: "Retry",
    remove: (n: string) => `Remove ${n}`,
    message: "Message",
  },
};

/** 첨부 파일: 카드 전체 트리거 + 따로 눌리는 동작(섀드씨엔). 빼면 다음 카드(없으면 입력칸)로 초점이 가는 것은 이 사전의 체험. */
export function Attachment({ locale = "ko" }: { locale?: Locale }) {
  const t = ATTACHMENT_TEXT[locale];
  const id = useId();
  const [items, setItems] = useState(() => startOf(t.files));
  const [msg, setMsg] = useState("");
  const triggers = useRef(new Map<number, HTMLButtonElement | null>());
  const input = useRef<HTMLTextAreaElement>(null);
  const uploading = items.some((a) => a.state === "uploading");
  useEffect(() => {
    if (!uploading) return;
    const t = setInterval(
      () =>
        setItems((list) =>
          list.map((a) => {
            if (a.state !== "uploading") return a;
            const pct = Math.min(a.pct + 12, 100);
            return { ...a, pct, state: pct === 100 ? "done" : "uploading" };
          }),
        ),
      400,
    );
    return () => clearInterval(t);
  }, [uploading]);

  const remove = (a: Att) => {
    const i = items.findIndex((x) => x.id === a.id);
    const next = items[i + 1] ?? items[i - 1];
    setItems(items.filter((x) => x.id !== a.id));
    setMsg(t.removed(a.name));
    (next ? triggers.current.get(next.id) : input.current)?.focus();
  };
  const retry = (a: Att) => {
    setItems(items.map((x) => (x.id === a.id ? { ...x, state: "uploading", pct: 0 } : x)));
    setMsg(t.retrying(a.name));
  };
  const desc = (a: Att) => (a.state === "uploading" ? t.uploading(a.pct) : a.state === "error" ? t.failed : a.meta);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <ul aria-label={t.list} className="space-y-2">
        {items.map((a) => (
          <li key={a.id} className={`relative flex items-center gap-3 rounded-xl border p-2.5 ${a.state === "error" ? "border-ink" : "border-line"}`}>
            <button
              ref={(el) => {
                triggers.current.set(a.id, el);
              }}
              type="button"
              aria-label={t.open(a.name)}
              onClick={() => setMsg(t.opened(a.name))}
              className="absolute inset-0 rounded-xl hover:bg-plate/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            />
            <span aria-hidden="true" className="pointer-events-none relative grid size-10 shrink-0 place-items-center rounded-lg bg-plate text-lg">
              {a.icon}
            </span>
            <span className="pointer-events-none relative min-w-0 flex-1">
              <span className={`block truncate text-sm font-semibold ${a.state === "uploading" ? "animate-pulse motion-reduce:animate-none" : ""}`}>{a.name}</span>
              <span className="block text-xs text-ink-muted">
                {a.state === "error" && <span aria-hidden="true">⚠ </span>}
                {desc(a)}
              </span>
              {a.state === "error" && (
                <button type="button" aria-label={t.retryLabel(a.name)} onClick={() => retry(a)} className={`${smallBtn} pointer-events-auto mt-1 -ml-2 text-accent`}>
                  {t.retry}
                </button>
              )}
            </span>
            <span className="relative flex shrink-0 gap-1">
              <button type="button" aria-label={t.remove(a.name)} onClick={() => remove(a)} className={`${smallBtn} w-8 bg-surface text-base`}>
                <span aria-hidden="true">×</span>
              </button>
            </span>
          </li>
        ))}
      </ul>
      <label htmlFor={`${id}-m`} className={`${labelCls} mt-4`}>
        {t.message}
      </label>
      <textarea id={`${id}-m`} ref={input} rows={2} className={`${field} mt-1 h-auto py-2`} />
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 채팅 말풍선 ───────── */

type Msg = { id: number; me: boolean; text: string };
const CHAT: Msg[] = [
  { id: 1, me: false, text: "안녕하세요, 무엇을 도와드릴까요?" },
  { id: 2, me: true, text: "주문한 물건이 아직 안 왔어요." },
  { id: 3, me: false, text: "주문 번호를 알려 주시겠어요?" },
];

const CHAT_TEXT = {
  ko: {
    chat: CHAT,
    reply: "확인해 볼게요. 잠시만 기다려 주세요.",
    log: "상담 대화",
    agentName: "상담원 하나",
    me: "나: ",
    agent: "상담원: ",
    typing: "상담원이 입력 중이에요",
    label: "메시지",
    placeholder: "메시지를 입력하세요",
    send: "보내기",
  },
  en: {
    chat: [
      { id: 1, me: false, text: "Hello, how can I help you?" },
      { id: 2, me: true, text: "My order hasn't arrived yet." },
      { id: 3, me: false, text: "Could you tell me your order number?" },
    ],
    reply: "Let me check. One moment, please.",
    log: "Support chat",
    agentName: "Agent Hana",
    me: "Me: ",
    agent: "Agent: ",
    typing: "The agent is typing",
    label: "Message",
    placeholder: "Type a message",
    send: "Send",
  },
};

/** 채팅 말풍선: role="log"(MDN) 안에 내 말풍선은 끝 쪽, 상담원은 시작 쪽. 보낸 쪽은 숨긴 글로도 알린다(색만으로 알리지 않음 — 섀드씨엔). */
export function ChatBubble({ locale = "ko" }: { locale?: Locale }) {
  const tx = CHAT_TEXT[locale];
  const id = useId();
  const [list, setList] = useState<Msg[]>(tx.chat);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [list, typing]);
  useEffect(() => {
    if (!typing) return;
    const t = setTimeout(() => {
      setList((l) => [...l, { id: l.length + 1, me: false, text: tx.reply }]);
      setTyping(false);
    }, 1000);
    return () => clearTimeout(t);
  }, [typing, tx]);
  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setList((l) => [...l, { id: l.length + 1, me: true, text: text.trim() }]);
    setText("");
    setTyping(true);
  };
  const bubble = (me: boolean) => `max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-6 ${me ? "rounded-br-md bg-accent text-accent-ink" : "rounded-bl-md bg-plate text-ink"}`;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div ref={log} role="log" aria-label={tx.log} className="flex max-h-72 flex-col gap-2 overflow-y-auto">
        {list.map((m, i) => (
          <div key={m.id} className={`flex flex-col ${m.me ? "items-end" : "items-start"}`}>
            {!m.me && list[i - 1]?.me !== false && <span className="mb-1 text-xs font-semibold text-ink-muted">{tx.agentName}</span>}
            <p className={bubble(m.me)}>
              <span className="sr-only">{m.me ? tx.me : tx.agent}</span>
              {m.text}
            </p>
          </div>
        ))}
        {typing && (
          <div className="flex items-start">
            <p className={bubble(false)}>
              <span className="sr-only">{tx.typing}</span>
              <span aria-hidden="true" className="tracking-widest">
                •••
              </span>
            </p>
          </div>
        )}
      </div>
      <form onSubmit={send} className="mt-3 flex gap-2">
        <label htmlFor={`${id}-m`} className="sr-only">
          {tx.label}
        </label>
        <input id={`${id}-m`} value={text} onChange={(e) => setText(e.target.value)} placeholder={tx.placeholder} className={`${field} min-w-0 flex-1`} />
        <button className={primaryBtn + " h-11 shrink-0"}>{tx.send}</button>
      </form>
    </div>
  );
}

/* ───────── 댓글 ───────── */

type Reply = { id: number; author: string; text: string; at: number; editedAt?: number; likes: number; liked: boolean; replies: Reply[] };
const MIN = 60_000;
// 처음 그릴 때의 시각. 정적 생성 중에는 없음(null)이라 시간을 그리지 않는다
let firstSeen: number | undefined;
const noop = () => () => {};
const useMountedAt = () =>
  useSyncExternalStore(
    noop,
    () => (firstSeen ??= Date.now()),
    () => null,
  );
// 이벤트 처리 함수에서만 부른다(그리는 중에 부르지 않음)
const clockNow = () => Date.now();
const COMMENT_TEXT = {
  ko: {
    ago: (m: number) => (m < 1 ? "방금" : m < 60 ? `${m}분 전` : `${Math.floor(m / 60)}시간 전`),
    seed: ["김도윤", "버튼 문구를 '저장'에서 '변경 사항 저장'으로 바꾸면 어떨까요?", "이서연", "좋아요. 설정 화면도 같이 바꿀게요."],
    me: "나",
    avatar: (author: string) => author.slice(-2),
    dateLocale: "ko-KR",
    edited: "· 수정됨",
    reply: "답글",
    like: "좋아요",
    replyTo: (author: string) => `${author} 님에게 답글`,
    postReply: "답글 달기",
    cancel: "취소",
    leave: "댓글 남기기",
    post: "댓글 달기",
    list: "댓글",
  },
  en: {
    ago: (m: number) => (m < 1 ? "just now" : m < 60 ? `${m} min ago` : `${Math.floor(m / 60)} hr ago`),
    seed: ["Jun Park", "How about changing the button label from 'Save' to 'Save changes'?", "Seoyeon Lee", "Sounds good. I'll change the settings screen too."],
    me: "Me",
    avatar: (author: string) => author.split(" ").map((w) => w[0]).join(""),
    dateLocale: "en-US",
    edited: "· Edited",
    reply: "Reply",
    like: "Like",
    replyTo: (author: string) => `Reply to ${author}`,
    postReply: "Post reply",
    cancel: "Cancel",
    leave: "Leave a comment",
    post: "Post comment",
    list: "Comments",
  },
};
const seed = (now: number, [a1, t1, a2, t2]: string[]): Reply[] => [
  {
    id: 1,
    author: a1,
    text: t1,
    at: now - 120 * MIN,
    likes: 3,
    liked: false,
    replies: [{ id: 2, author: a2, text: t2, at: now - 50 * MIN, editedAt: now - 30 * MIN, likes: 0, liked: false, replies: [] }],
  },
];

/** 댓글: 아바타·작성자·시간·본문·동작, 답글은 들여 붙인다(애틀래시안·Salt). 답글 입력칸·새 답글로 초점을 옮기는 것은 이 사전의 체험. */
export function Comment({ locale = "ko" }: { locale?: Locale }) {
  const tx = COMMENT_TEXT[locale];
  const ago = (now: number, at: number) => tx.ago(Math.floor((now - at) / MIN));
  const id = useId();
  const mountedAt = useMountedAt();
  const [added, setAdded] = useState<(Reply & { parent?: number })[]>([]);
  const [overrides, setOverrides] = useState<Record<number, Partial<Reply>>>({});
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [draft, setDraft] = useState("");
  const [top, setTop] = useState("");
  const [focusId, setFocusId] = useState<number | null>(null);
  const [now, setNow] = useState<number | null>(null);
  const nodes = useRef(new Map<number, HTMLElement | null>());
  const replyBtns = useRef(new Map<number, HTMLButtonElement | null>());
  useEffect(() => {
    if (focusId !== null) nodes.current.get(focusId)?.focus();
  }, [focusId]);

  if (mountedAt === null) return <div className={`${panel} mx-auto max-w-md min-h-40`} />;
  const clock = now ?? mountedAt;
  // 처음 댓글 + 새로 단 것(부모 id를 가진 답글은 그 아래로)
  const all = [...seed(mountedAt, tx.seed), ...added.filter((a) => a.parent === undefined)];
  const childrenOf = (r: Reply): Reply[] => [...r.replies, ...added.filter((a) => a.parent === r.id)];
  const merged = (r: Reply) => ({ ...r, ...overrides[r.id] });

  const post = (text: string, parent?: number) => {
    const t = clockNow();
    const nid = 100 + added.length;
    setAdded((l) => [...l, { id: nid, author: tx.me, text, at: t, likes: 0, liked: false, replies: [], parent }]);
    setNow(t);
    setFocusId(nid);
  };
  const like = (r: Reply) => setOverrides((o) => ({ ...o, [r.id]: { liked: !r.liked, likes: r.likes + (r.liked ? -1 : 1) } }));

  const render = (raw: Reply, depth: number): ReactNode => {
    const r = merged(raw);
    const kids = childrenOf(raw);
    return (
      <article
        key={r.id}
        ref={(el) => {
          nodes.current.set(r.id, el);
        }}
        tabIndex={-1}
        aria-labelledby={`${id}-a${r.id}`}
        className={`rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${depth ? "mt-3 ml-5 border-l-2 border-line pl-3" : "mt-4"}`}
      >
        <div className="flex gap-2.5">
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-accent">
            {tx.avatar(r.author)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex flex-wrap items-baseline gap-x-2 text-sm">
              <span id={`${id}-a${r.id}`} className="font-bold">
                {r.author}
              </span>
              <time dateTime={new Date(r.at).toISOString()} title={new Date(r.at).toLocaleString(tx.dateLocale)} className="text-xs text-ink-muted">
                {ago(clock, r.at)}
              </time>
              {r.editedAt && (
                <span className="text-xs text-ink-muted">
                  {tx.edited}{" "}
                  <time dateTime={new Date(r.editedAt).toISOString()} title={new Date(r.editedAt).toLocaleString(tx.dateLocale)}>
                    {ago(clock, r.editedAt)}
                  </time>
                </span>
              )}
            </p>
            <p className="mt-0.5 text-sm leading-6">{r.text}</p>
            <div className="mt-1 flex gap-1">
              <button
                type="button"
                ref={(el) => {
                  replyBtns.current.set(r.id, el);
                }}
                aria-expanded={replyTo === r.id}
                onClick={() => {
                  setDraft("");
                  setReplyTo(replyTo === r.id ? null : r.id);
                }}
                className={smallBtn}
              >
                {tx.reply}
              </button>
              <button type="button" aria-pressed={r.liked} onClick={() => like(r)} className={`${smallBtn} aria-pressed:text-accent`}>
                {tx.like} {r.likes}
              </button>
            </div>
            {replyTo === r.id && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!draft.trim()) return;
                  post(draft.trim(), raw.id);
                  setReplyTo(null);
                }}
                className="mt-2"
              >
                <label htmlFor={`${id}-r${r.id}`} className="sr-only">
                  {tx.replyTo(r.author)}
                </label>
                <textarea id={`${id}-r${r.id}`} autoFocus rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} className={`${field} h-auto py-2 text-sm`} />
                <div className="mt-2 flex gap-2">
                  <button className={`${primaryBtn} h-9`}>{tx.postReply}</button>
                  <button
                    type="button"
                    onClick={() => {
                      setReplyTo(null);
                      replyBtns.current.get(r.id)?.focus();
                    }}
                    className={`${secondaryBtn} h-9`}
                  >
                    {tx.cancel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
        {kids.map((k) => render(k, depth + 1))}
      </article>
    );
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!top.trim()) return;
          post(top.trim());
          setTop("");
        }}
      >
        <label htmlFor={`${id}-new`} className={labelCls}>
          {tx.leave}
        </label>
        <textarea id={`${id}-new`} rows={2} value={top} onChange={(e) => setTop(e.target.value)} className={`${field} mt-1 h-auto py-2 text-sm`} />
        <button className={`${primaryBtn} mt-2 h-9`}>{tx.post}</button>
      </form>
      <section aria-label={tx.list}>{all.map((r) => render(r, 0))}</section>
    </div>
  );
}

/* ───────── QR 코드 ───────── */

// 예시 그림: 세 모서리의 찾기 무늬만 진짜 QR 모양이고 나머지 칸은 고정 무늬라 스캔되지 않는다
const N = 21;
const finder = (x: number, y: number) =>
  [
    [0, 0],
    [N - 7, 0],
    [0, N - 7],
  ].some(([fx, fy]) => {
    const dx = x - fx;
    const dy = y - fy;
    if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return false;
    return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
  });
const nearFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
const CELLS: [number, number][] = [];
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++) if (nearFinder(x, y) ? finder(x, y) : (x * 7 + y * 13 + x * y) % 5 < 2) CELLS.push([x, y]);
const APP_URL = "https://example.com/app";

const QR_TEXT = {
  ko: {
    copied: "주소를 복사했어요",
    failed: "복사하지 못했어요. 주소를 직접 골라 복사해 주세요",
    size: "크기",
    big: "크게 200px",
    small: "작게 120px",
    alt: "앱 받기 주소 QR 코드 (예시 그림, 스캔되지 않아요)",
    caption: "휴대폰 카메라로 앱 받기",
    copy: "주소 복사",
    note: "예시 그림이에요 — 실제로 스캔되지 않아요.",
  },
  en: {
    copied: "Link copied",
    failed: "Couldn't copy. Please select the link and copy it yourself",
    size: "Size",
    big: "Large 200px",
    small: "Small 120px",
    alt: "QR code for the app download link (sample image, it won't scan)",
    caption: "Get the app with your phone camera",
    copy: "Copy link",
    note: "This is a sample image — it won't actually scan.",
  },
};

/** QR 코드: 정적 예시 그림. 크기 고르기(앤트 FAQ — 안 읽히면 키우기)와 같은 주소의 글 링크·복사 버튼. */
export function QrCode({ locale = "ko" }: { locale?: Locale }) {
  const tx = QR_TEXT[locale];
  const id = useId();
  const [big, setBig] = useState(false);
  const [msg, setMsg] = useState("");
  const size = big ? 200 : 120;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(APP_URL);
      setMsg(tx.copied);
    } catch {
      setMsg(tx.failed);
    }
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset className="flex gap-4 text-sm">
        <legend className={labelCls}>{tx.size}</legend>
        {[false, true].map((v) => (
          <label key={String(v)} className="mt-1 flex items-center gap-1.5">
            <input type="radio" name={`${id}-s`} checked={big === v} onChange={() => setBig(v)} className="size-4 accent-[var(--accent)]" />
            {v ? tx.big : tx.small}
          </label>
        ))}
      </fieldset>
      <figure className="mt-3 flex flex-wrap items-center gap-4">
        <svg
          role="img"
          aria-label={tx.alt}
          viewBox={`-2 -2 ${N + 4} ${N + 4}`}
          width={size}
          height={size}
          shapeRendering="crispEdges"
          className="h-auto max-w-full shrink-0 rounded-lg bg-white"
        >
          {CELLS.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1d1d1f" />
          ))}
        </svg>
        <figcaption className="min-w-40 flex-1 text-sm">
          <span className="block font-semibold">{tx.caption}</span>
          <a href={APP_URL} className="mt-1 block font-semibold break-all text-accent underline underline-offset-4">
            {APP_URL.replace("https://", "")}
          </a>
          <button type="button" onClick={copy} className={`${secondaryBtn} mt-2 h-9`}>
            {tx.copy}
          </button>
          <span className="mt-2 block text-xs text-ink-muted">{tx.note}</span>
        </figcaption>
      </figure>
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 하이라이트 ───────── */

const PASSAGE = "버튼은 누르면 바로 일이 일어나는 요소다. 링크는 다른 곳으로 이동하고, 버튼은 이 화면에서 동작한다. 아이콘 버튼에는 이름을 따로 준다.";

const HIGHLIGHT_TEXT = {
  ko: { passage: PASSAGE, query: "버튼", label: "본문에서 찾기", hits: (q: string, n: number) => `'${q}' ${n}곳`, none: "맞는 곳이 없어요" },
  en: {
    passage: "A button is an element that makes something happen right when you press it. A link goes somewhere else, and a button acts on this screen. Give an icon button a separate name.",
    query: "button",
    label: "Find in the text",
    hits: (q: string, n: number) => `'${q}' — ${n} ${n === 1 ? "match" : "matches"}`,
    none: "No matches",
  },
};

/** 하이라이트: 검색과 맞은 낱말을 <mark>로(MDN의 예, 차크라 Highlight의 ignoreCase·matchAll과 같은 동작). 수는 role="status". */
export function Highlight({ locale = "ko" }: { locale?: Locale }) {
  const tx = HIGHLIGHT_TEXT[locale];
  const PASSAGE = tx.passage;
  const id = useId();
  const [q, setQ] = useState(tx.query);
  const query = q.trim();
  const parts = query ? PASSAGE.split(new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi")) : [PASSAGE];
  const hits = query ? (parts.length - 1) / 2 : 0;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={`${id}-q`} className={labelCls}>
        {tx.label}
      </label>
      <input id={`${id}-q`} type="search" value={q} onChange={(e) => setQ(e.target.value)} className={`${field} mt-1`} />
      <p data-passage className="mt-3 rounded-lg bg-plate p-3 leading-7">
        {parts.map((p, i) =>
          i % 2 ? (
            <mark key={i} className="rounded bg-accent-soft px-0.5 font-semibold text-ink">
              {p}
            </mark>
          ) : (
            p
          ),
        )}
      </p>
      <Status>{query ? (hits ? tx.hits(query, hits) : tx.none) : ""}</Status>
    </div>
  );
}
