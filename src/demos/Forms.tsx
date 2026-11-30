"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { CAL_TEXT, Status, WEEK, addDays, field, labelCls, md, stop, ymd } from "./Inputs";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 입력·실행 묶음(T-07 묶음 1)의 조작 UI. 실제 저장·전송 없이 체험만 한다.

const optionCls = (active: boolean, selected: boolean) =>
  `flex min-h-9 cursor-pointer items-center justify-between gap-1 rounded-lg px-2 py-1 text-sm ${selected ? "bg-accent-soft font-semibold text-accent" : ""} ${
    active ? "group-focus:outline-2 group-focus:-outline-offset-2 group-focus:outline-accent" : "" // 지금 줄 테두리는 그 목록에 초점이 있을 때만
  }`;
const listCls = "group rounded-xl border border-line bg-surface p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/* ───────── 데이트 피커 ───────── */

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const m = s.trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return d.getMonth() === +m[2] - 1 ? d : null; // 2월 30일 같은 없는 날 거름
};
/** 오늘(시각 없이) — 빈 칸·잘못된 값으로 열면 여기에 초점(APG 예제) */
const today = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};
/** 같은 날짜로 다른 달에 가되, 그 달에 없는 날이면 마지막 날로 */
const sameDay = (d: Date, y: number, m: number) => new Date(y, m, Math.min(d.getDate(), new Date(y, m + 1, 0).getDate()));

const DATE_PICKER_TEXT = {
  ko: {
    picked: (d: Date) => `출발일을 ${d.getFullYear()}년 ${md(d)} ${WEEK[d.getDay()]}요일로 골랐어요`,
    label: "출발일",
    hint: "예: 2026-12-24",
    open: "날짜 고르기",
    dialog: "출발일 고르기",
    keys: "←/→ 하루, ↑/↓ 한 주, PageUp/PageDown 한 달(Shift면 한 해), Enter 고르기, Esc 닫기. 처음엔 오늘(고른 날이 있으면 그날)에 초점",
  },
  en: {
    picked: (d: Date) => `Departure date set to ${d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" })}`,
    label: "Departure date",
    hint: "For example, 2026-12-24",
    open: "Choose date",
    dialog: "Choose departure date",
    keys: "←/→ one day, ↑/↓ one week, PageUp/PageDown one month (one year with Shift), Enter to choose, Esc to close. Focus starts on today (or the chosen day, if there is one)",
  },
};

/** 데이트 피커: APG 날짜 선택 대화 상자 예제의 키 규칙. 칸에 직접 치거나 달력에서 고른다. */
export function DatePicker({ locale = "ko" }: { locale?: Locale }) {
  const x = DATE_PICKER_TEXT[locale];
  const c = CAL_TEXT[locale];
  const id = useId();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => new Date(2000, 0, 1)); // 자리 채움 — 열 때(show) 오늘이나 고른 날로 바꾼다. 그리는 중 new Date()는 정적 생성이 막는다
  const [msg, setMsg] = useState("");
  const btn = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLTableElement>(null);
  const dlg = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    moved.current = false;
  }, [active, open]);
  // aria-modal이므로 바깥을 쓰면 값은 그대로 두고 닫는다(APG 예제 handleBackgroundMouseUp과 같음, 초점은 누른 곳에 둔다)
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      const t = e.target as Element;
      if (!dlg.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("pointerup", outside);
    return () => document.removeEventListener("pointerup", outside);
  }, [open]);

  const chosen = parse(value);
  const show = () => {
    moved.current = true;
    setActive(chosen ?? today());
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  const go = (d: Date) => {
    moved.current = true;
    setActive(d);
  };
  const pick = (d: Date) => {
    setValue(iso(d));
    setMsg(x.picked(d));
    close();
  };

  const y = active.getFullYear();
  const m = active.getMonth();
  const first = new Date(y, m, 1);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(first, i - first.getDay()));
  const weeks = Array.from({ length: cells[35].getMonth() === m ? 6 : 5 }, (_, w) => cells.slice(w * 7, w * 7 + 7));

  const onGridKey = (e: KeyboardEvent) => {
    const map: Record<string, () => Date> = {
      ArrowLeft: () => addDays(active, -1),
      ArrowRight: () => addDays(active, 1),
      ArrowUp: () => addDays(active, -7),
      ArrowDown: () => addDays(active, 7),
      Home: () => addDays(active, -active.getDay()),
      End: () => addDays(active, 6 - active.getDay()),
      PageUp: () => (e.shiftKey ? sameDay(active, y - 1, m) : sameDay(active, y, m - 1)),
      PageDown: () => (e.shiftKey ? sameDay(active, y + 1, m) : sameDay(active, y, m + 1)),
    };
    if (map[e.key]) {
      e.preventDefault();
      go(map[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    }
  };
  const navBtn = "grid size-9 place-items-center rounded-lg hover:bg-plate";

  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <label htmlFor={`${id}-in`} className={labelCls}>
        {x.label}
      </label>
      <p id={`${id}-h`} className="mt-1 text-xs text-ink-muted">
        {x.hint}
      </p>
      <div className="mt-2 flex gap-2">
        <input id={`${id}-in`} value={value} onChange={(e) => setValue(e.target.value)} aria-describedby={`${id}-h`} inputMode="numeric" className={field} />
        <button
          ref={btn}
          type="button"
          aria-label={x.open}
          aria-expanded={open}
          aria-controls={open ? `${id}-dlg` : undefined}
          onClick={() => (open ? close() : show())}
          className={`${secondaryBtn} shrink-0 px-3`}
        >
          <span aria-hidden="true">📅</span>
        </button>
      </div>
      {open && (
        <div
          ref={dlg}
          id={`${id}-dlg`}
          role="dialog"
          aria-modal="true"
          aria-label={x.dialog}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              stop(e);
              close();
            } else if (e.key === "Tab") {
              // 모달이라 Tab은 대화 상자 안에서만 돈다
              const stops = [...e.currentTarget.querySelectorAll<HTMLElement>('button, [tabindex="0"]')];
              const i = stops.indexOf(document.activeElement as HTMLElement);
              const next = e.shiftKey ? (i <= 0 ? stops.length - 1 : i - 1) : i === stops.length - 1 ? 0 : i + 1;
              e.preventDefault();
              stops[next]?.focus();
            }
          }}
          className="mt-2 rounded-xl border border-line bg-surface p-2"
        >
          <div className="flex items-center justify-between">
            <button type="button" aria-label={c.prev} onClick={() => setActive(sameDay(active, y, m - 1))} className={navBtn}>
              ‹
            </button>
            <h3 id={`${id}-m`} aria-live="polite" className="font-semibold">
              {c.month(y, m)}
            </h3>
            <button type="button" aria-label={c.next} onClick={() => setActive(sameDay(active, y, m + 1))} className={navBtn}>
              ›
            </button>
          </div>
          <table ref={grid} role="grid" aria-labelledby={`${id}-m`} onKeyDown={onGridKey} className="mt-1 w-full table-fixed text-center text-sm">
            <thead>
              <tr>
                {c.week.map((w) => (
                  <th key={w} scope="col" className="h-8 font-semibold text-ink-muted">
                    {w}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weeks.map((week, wi) => (
                <tr key={wi}>
                  {week.map((d) => {
                    const sel = !!chosen && ymd(d) === ymd(chosen);
                    return (
                      <td
                        key={ymd(d)}
                        role="gridcell"
                        tabIndex={ymd(d) === ymd(active) ? 0 : -1}
                        aria-selected={sel || undefined}
                        aria-label={c.dayLabel(d)}
                        onClick={() => pick(d)}
                        className={`h-9 cursor-pointer focus:outline-none [&:focus>span]:outline-2 [&:focus>span]:outline-offset-2 [&:focus>span]:outline-accent ${d.getMonth() !== m ? "text-ink-muted" : ""}`}
                      >
                        <span className={`mx-auto grid size-8 place-items-center rounded-full ${sel ? "bg-accent font-bold text-accent-ink" : "hover:bg-plate"}`}>{d.getDate()}</span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-1 text-xs text-ink-muted">{x.keys}</p>
        </div>
      )}
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 단계식 선택 ───────── */

type Node = { name: string; children?: Node[] };
const AREAS: Node[] = [
  { name: "서울", children: [{ name: "강남구", children: [{ name: "역삼동" }, { name: "삼성동" }, { name: "대치동" }] }, { name: "마포구", children: [{ name: "합정동" }, { name: "서교동" }] }] },
  { name: "부산", children: [{ name: "해운대구", children: [{ name: "우동" }, { name: "중동" }] }, { name: "수영구", children: [{ name: "광안동" }, { name: "남천동" }] }] },
  { name: "제주", children: [{ name: "제주시", children: [{ name: "노형동" }, { name: "연동" }] }, { name: "서귀포시", children: [{ name: "중문동" }, { name: "대정읍" }] }] },
];
const LEVELS = ["시/도", "시군구", "동"];
/** path(층마다 고른 순번)를 따라가며 층마다 보기 목록을 돌려준다 */
const columnsOf = (path: number[], areas = AREAS) => {
  const cols = [areas];
  for (const i of path.slice(0, -1)) cols.push(cols[cols.length - 1][i].children!);
  return cols;
};

const CASCADER_TEXT = {
  ko: {
    areas: AREAS,
    levels: LEVELS,
    label: "지역",
    placeholder: "지역을 골라 주세요",
    keys: "↑/↓ 이동, →·Enter 다음 단계, ← 앞 단계, 마지막 칸 Enter 확정, Esc 닫기",
  },
  en: {
    areas: [
      { name: "Seoul", children: [{ name: "Gangnam-gu", children: [{ name: "Yeoksam-dong" }, { name: "Samseong-dong" }, { name: "Daechi-dong" }] }, { name: "Mapo-gu", children: [{ name: "Hapjeong-dong" }, { name: "Seogyo-dong" }] }] },
      { name: "Busan", children: [{ name: "Haeundae-gu", children: [{ name: "U-dong" }, { name: "Jung-dong" }] }, { name: "Suyeong-gu", children: [{ name: "Gwangan-dong" }, { name: "Namcheon-dong" }] }] },
      { name: "Jeju", children: [{ name: "Jeju-si", children: [{ name: "Nohyeong-dong" }, { name: "Yeon-dong" }] }, { name: "Seogwipo-si", children: [{ name: "Jungmun-dong" }, { name: "Daejeong-eup" }] }] },
    ] as Node[],
    levels: ["Province / city", "District", "Neighborhood"],
    label: "Area",
    placeholder: "Choose an area",
    keys: "↑/↓ move, → or Enter next level, ← previous level, Enter in the last column to confirm, Esc to close",
  },
};

/** 단계식 선택: 층마다 목록 상자 칸 하나. 지금 칸은 늘 마지막 칸이다. */
export function Cascader({ locale = "ko" }: { locale?: Locale }) {
  const x = CASCADER_TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [path, setPath] = useState<number[]>([0]);
  const [value, setValue] = useState<number[] | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const lists = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (open) lists.current[path.length - 1]?.focus();
  }, [open, path.length]);

  const cols = columnsOf(path, x.areas);
  const label = (p: number[]) => columnsOf(p, x.areas).map((c, k) => c[p[k]].name).join(" / ");
  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  // 부모면 다음 칸을 열고, 끝 값이면 확정
  const enter = (p: number[]) => {
    const node = columnsOf(p, x.areas)[p.length - 1][p[p.length - 1]];
    if (node.children) setPath([...p, 0]);
    else {
      setValue(p);
      close();
    }
  };
  const onKey = (e: KeyboardEvent) => {
    const k = path.length - 1;
    const n = cols[k].length;
    const set = (i: number) => setPath([...path.slice(0, k), i]);
    const act: Record<string, () => void> = {
      ArrowDown: () => set(Math.min(path[k] + 1, n - 1)),
      ArrowUp: () => set(Math.max(path[k] - 1, 0)),
      Home: () => set(0),
      End: () => set(n - 1),
      ArrowRight: () => cols[k][path[k]].children && setPath([...path, 0]),
      ArrowLeft: () => k > 0 && setPath(path.slice(0, -1)),
      Enter: () => enter(path),
    };
    if (act[e.key]) {
      e.preventDefault();
      act[e.key]();
    } else if (e.key === "Escape") {
      stop(e);
      close();
    }
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      <button
        ref={btn}
        id={`${id}-b`}
        type="button"
        aria-labelledby={`${id}-l ${id}-b`}
        aria-expanded={open}
        aria-controls={open ? `${id}-p` : undefined}
        onClick={() => {
          if (open) return close();
          setPath(value ?? [0]);
          setOpen(true);
        }}
        className={`${field} mt-2 flex items-center justify-between text-left`}
      >
        <span className={value ? "" : "text-ink-muted"}>{value ? label(value) : x.placeholder}</span>
        <span aria-hidden="true" className="text-ink-muted">
          ▾
        </span>
      </button>
      {open && (
        <div id={`${id}-p`} onKeyDown={onKey} className="mt-2 flex gap-1 rounded-xl border border-line bg-plate p-1">
          {cols.map((col, k) => (
            <div
              key={k}
              ref={(el) => {
                lists.current[k] = el;
              }}
              role="listbox"
              aria-label={x.levels[k]}
              tabIndex={k === path.length - 1 ? 0 : -1}
              aria-activedescendant={`${id}-${k}-${path[k]}`}
              className={`${listCls} min-w-0 flex-1`}
            >
              {col.map((node, i) => (
                <div
                  key={node.name}
                  id={`${id}-${k}-${i}`}
                  role="option"
                  aria-selected={path[k] === i}
                  onClick={() => enter([...path.slice(0, k), i])}
                  className={optionCls(k === path.length - 1 && path[k] === i, path[k] === i)}
                >
                  <span className="truncate">{node.name}</span>
                  {node.children && <span aria-hidden="true">›</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
      <p className="mt-2 text-xs text-ink-muted">{x.keys}</p>
    </div>
  );
}

/* ───────── 이동 목록 ───────── */

const TRANSFER_TEXT = {
  ko: {
    columns: ["주문 번호", "주문일", "고객 이름", "상품명", "수량", "금액", "배송 상태"],
    initial: ["주문 번호", "금액"],
    pickAdd: "추가할 열을 먼저 골라 주세요 (Space)",
    added: (n: number) => `${n}개를 '보일 열'에 추가했어요`,
    pickRemove: "뺄 열을 먼저 골라 주세요 (Space)",
    removed: (n: number) => `${n}개를 뺐어요`,
    left: "고를 수 있는 열",
    right: "보일 열",
    add: "추가 ",
    remove: " 빼기",
    hint: "↑/↓ 이동, Space 고르기, Shift+↑/↓ 옮기며 고르기, Ctrl+A(⌘A) 모두, 왼쪽 Enter = 추가, 오른쪽 Delete = 빼기",
  },
  en: {
    columns: ["Order number", "Order date", "Customer name", "Product", "Quantity", "Amount", "Shipping status"],
    initial: ["Order number", "Amount"],
    pickAdd: "Select columns to add first (Space)",
    added: (n: number) => `Added ${n} ${n === 1 ? "column" : "columns"} to 'Visible'`,
    pickRemove: "Select columns to remove first (Space)",
    removed: (n: number) => `Removed ${n} ${n === 1 ? "column" : "columns"}`,
    left: "Available",
    right: "Visible",
    add: "Add ",
    remove: " Remove",
    hint: "↑/↓ move, Space selects, Shift+↑/↓ moves while selecting, Ctrl+A (⌘A) all, Enter in the left list = Add, Delete in the right list = Remove",
  },
};

function TransferSide({
  id,
  title,
  items,
  sel,
  setSel,
  onEnter,
  enterKey,
  listRef,
}: {
  id: string;
  title: string;
  items: string[];
  sel: Set<string>;
  setSel: (s: Set<string>) => void;
  onEnter: () => void;
  enterKey: string;
  listRef: Ref<HTMLDivElement>;
}) {
  const [active, setActive] = useState(0);
  const cur = Math.min(active, items.length - 1);
  const toggle = (item: string) => {
    const s = new Set(sel);
    if (s.has(item)) s.delete(item);
    else s.add(item);
    setSel(s);
  };
  const onKey = (e: KeyboardEvent) => {
    const n = items.length;
    const to = { ArrowDown: Math.min(cur + 1, n - 1), ArrowUp: Math.max(cur - 1, 0), Home: 0, End: n - 1 }[e.key];
    if (to !== undefined && n) {
      e.preventDefault();
      setActive(to);
      if (e.shiftKey && (e.key === "ArrowDown" || e.key === "ArrowUp")) setSel(new Set(sel).add(items[to])); // APG: Shift+↑/↓는 옮기며 고르기
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a" && n) {
      e.preventDefault();
      setSel(items.every((it) => sel.has(it)) ? new Set() : new Set(items)); // APG: 모두 골랐으면 모두 풀기
    } else if (e.key === " " && n) {
      e.preventDefault();
      toggle(items[cur]);
    } else if (e.key === enterKey) {
      e.preventDefault();
      onEnter();
    }
  };
  return (
    <div className="min-w-0">
      <p id={`${id}-t`} className="mb-1 text-xs font-bold text-ink-muted">
        {title} {items.length}
      </p>
      <div
        ref={listRef}
        role="listbox"
        aria-multiselectable="true"
        aria-labelledby={`${id}-t`}
        tabIndex={0}
        aria-activedescendant={items.length ? `${id}-${cur}` : undefined}
        onKeyDown={onKey}
        className={`${listCls} h-48 overflow-y-auto`}
      >
        {items.map((item, i) => (
          <div
            key={item}
            id={`${id}-${i}`}
            role="option"
            aria-selected={sel.has(item)}
            onClick={() => {
              setActive(i);
              toggle(item);
            }}
            className={optionCls(i === cur, sel.has(item))}
          >
            <span className="min-w-0 break-keep">{item}</span>
            {sel.has(item) && <span aria-hidden="true">✓</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 이동 목록: APG '순서를 바꿀 수 있는 리스트박스' 예제 2처럼 여러 개 골라 옮긴다. */
export function TransferList({ locale = "ko" }: { locale?: Locale }) {
  const x = TRANSFER_TEXT[locale];
  const COLUMNS = x.columns;
  const id = useId();
  const [right, setRight] = useState<string[]>(x.initial);
  const [selL, setSelL] = useState<Set<string>>(new Set());
  const [selR, setSelR] = useState<Set<string>>(new Set());
  const [msg, setMsg] = useState("");
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const left = COLUMNS.filter((c) => !right.includes(c));

  const add = () => {
    if (!selL.size) return setMsg(x.pickAdd);
    setRight(COLUMNS.filter((c) => right.includes(c) || selL.has(c)));
    setMsg(x.added(selL.size));
    setSelL(new Set());
    leftRef.current?.focus(); // 초점은 원래 목록에 — 누른 버튼이 꺼져도 길을 잃지 않게
  };
  const remove = () => {
    if (!selR.size) return setMsg(x.pickRemove);
    setRight(right.filter((c) => !selR.has(c)));
    setMsg(x.removed(selR.size));
    setSelR(new Set());
    rightRef.current?.focus();
  };
  const move = "h-9 rounded-lg border border-line bg-surface px-2 text-sm font-semibold text-ink disabled:opacity-40";

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        <TransferSide id={`${id}-l`} title={x.left} items={left} sel={selL} setSel={setSelL} onEnter={add} enterKey="Enter" listRef={leftRef} />
        <div className="flex flex-col gap-2">
          <button type="button" onClick={add} disabled={!selL.size} className={move}>
            {x.add}
            <span aria-hidden="true">→</span>
          </button>
          <button type="button" onClick={remove} disabled={!selR.size} className={move}>
            <span aria-hidden="true">←</span>
            {x.remove}
          </button>
        </div>
        <TransferSide id={`${id}-r`} title={x.right} items={right} sel={selR} setSel={setSelR} onEnter={remove} enterKey="Delete" listRef={rightRef} />
      </div>
      <Status>{msg}</Status>
      <p className="text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}

/* ───────── 트리 선택 ───────── */

const FOLDERS: Node[] = [
  { name: "문서", children: [{ name: "업무", children: [{ name: "보고서" }, { name: "회의록" }] }, { name: "개인" }] },
  { name: "사진", children: [{ name: "2026년" }] },
  { name: "다운로드" },
];
type Row = { path: string; node: Node; parent: string | null };
const ancestors = (path: string) => path.split("/").slice(0, -1).map((_, i, a) => a.slice(0, i + 1).join("/"));

const TREE_SELECT_TEXT = {
  ko: { folders: FOLDERS, label: "저장할 폴더", keys: "↑/↓ 이동, → 펼치기·첫 하위, ← 접기·상위, Enter 고르기, Esc 닫기" },
  en: {
    folders: [
      { name: "Documents", children: [{ name: "Work", children: [{ name: "Reports" }, { name: "Meeting notes" }] }, { name: "Personal" }] },
      { name: "Photos", children: [{ name: "2026" }] },
      { name: "Downloads" },
    ] as Node[],
    label: "Folder to save in",
    keys: "↑/↓ move, → expand or first child, ← collapse or parent, Enter to choose, Esc to close",
  },
};

/** 트리 선택: 버튼(aria-haspopup="tree") 아래 APG 트리 뷰. 아무 층의 폴더나 고를 수 있다. */
export function TreeSelect({ locale = "ko" }: { locale?: Locale }) {
  const x = TREE_SELECT_TEXT[locale];
  const FOLDERS = x.folders;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(FOLDERS[0].name);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [focused, setFocused] = useState(FOLDERS[0].name);
  const btn = useRef<HTMLButtonElement>(null);
  const refs = useRef(new Map<string, HTMLLIElement | null>());
  useEffect(() => {
    if (open) refs.current.get(focused)?.focus();
  }, [open, focused]);

  const rows: Row[] = [];
  const walk = (nodes: Node[], parent: string | null) =>
    nodes.forEach((node) => {
      const path = parent ? `${parent}/${node.name}` : node.name;
      rows.push({ path, node, parent });
      if (node.children && expanded.has(path)) walk(node.children, path);
    });
  walk(FOLDERS, null);

  const close = () => {
    setOpen(false);
    btn.current?.focus();
  };
  const choose = (path: string) => {
    setValue(path);
    close();
  };
  const toggle = (path: string, to: boolean) => setExpanded((s) => (to ? new Set(s).add(path) : new Set([...s].filter((p) => p !== path))));
  const onKey = (e: KeyboardEvent) => {
    const i = rows.findIndex((r) => r.path === focused);
    const r = rows[i];
    const isOpen = !!r.node.children && expanded.has(r.path);
    const act: Record<string, () => void> = {
      ArrowDown: () => i < rows.length - 1 && setFocused(rows[i + 1].path),
      ArrowUp: () => i > 0 && setFocused(rows[i - 1].path),
      Home: () => setFocused(rows[0].path),
      End: () => setFocused(rows[rows.length - 1].path),
      ArrowRight: () => (isOpen ? setFocused(rows[i + 1].path) : r.node.children && toggle(r.path, true)),
      ArrowLeft: () => (isOpen ? toggle(r.path, false) : r.parent && setFocused(r.parent)),
      Enter: () => choose(r.path),
    };
    if (act[e.key]) {
      e.preventDefault();
      act[e.key]();
    } else if (e.key === "Escape") {
      stop(e);
      close();
    }
  };

  const render = (nodes: Node[], parent: string | null, level: number): ReactNode =>
    nodes.map((node) => {
      const path = parent ? `${parent}/${node.name}` : node.name;
      const isOpen = expanded.has(path);
      return (
        <li
          key={path}
          ref={(el) => {
            refs.current.set(path, el);
          }}
          role="treeitem"
          aria-label={node.name}
          aria-expanded={node.children ? isOpen : undefined}
          aria-selected={value === path}
          tabIndex={focused === path ? 0 : -1}
          onClick={(e) => {
            e.stopPropagation();
            choose(path);
          }}
          className="cursor-pointer focus-visible:outline-none [&:focus-visible>span]:outline-2 [&:focus-visible>span]:-outline-offset-2 [&:focus-visible>span]:outline-accent"
        >
          <span
            style={{ paddingLeft: 8 + level * 20 }}
            className={`flex h-9 items-center gap-1.5 rounded-lg pr-2 text-sm hover:bg-plate ${value === path ? "bg-accent-soft font-semibold text-accent" : ""}`}
          >
            <span
              aria-hidden="true"
              className="w-3 text-ink-muted"
              onClick={(e) => {
                if (!node.children) return;
                e.stopPropagation(); // ▸만 누르면 고르지 않고 펼치기
                setFocused(path);
                toggle(path, !isOpen);
              }}
            >
              {node.children ? (isOpen ? "▾" : "▸") : ""}
            </span>
            <span aria-hidden="true">📁</span>
            {node.name}
          </span>
          {node.children && isOpen && <ul role="group">{render(node.children, path, level + 1)}</ul>}
        </li>
      );
    });

  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      <button
        ref={btn}
        id={`${id}-b`}
        type="button"
        aria-labelledby={`${id}-l ${id}-b`}
        aria-haspopup="tree"
        aria-expanded={open}
        aria-controls={open ? `${id}-t` : undefined}
        onClick={() => {
          if (open) return close();
          setExpanded(new Set(ancestors(value)));
          setFocused(value);
          setOpen(true);
        }}
        className={`${field} mt-2 flex items-center justify-between text-left`}
      >
        <span>{value.split("/").join(" / ")}</span>
        <span aria-hidden="true" className="text-ink-muted">
          ▾
        </span>
      </button>
      {open && (
        <ul id={`${id}-t`} role="tree" aria-label={x.label} onKeyDown={onKey} className="mt-2 rounded-xl border border-line bg-surface p-1">
          {render(FOLDERS, null, 0)}
        </ul>
      )}
      <p className="mt-2 text-xs text-ink-muted">{x.keys}</p>
    </div>
  );
}

/* ───────── 멘션 입력 ───────── */

const MENTIONS_TEXT = {
  ko: {
    people: ["김하나", "김민준", "이서연", "박지호", "최유나"],
    label: "댓글",
    hint: "@를 치면 팀원을 언급할 수 있어요",
    list: "언급할 팀원",
    found: (n: number) => `팀원 ${n}명 — ↑/↓로 고르고 Enter`,
    none: "찾는 사람이 없어요",
  },
  en: {
    people: ["Hana Kim", "Minjun Kim", "Seoyeon Lee", "Jun Park", "Yuna Choi"],
    label: "Comment",
    hint: "Type @ to mention a teammate",
    list: "Teammates to mention",
    found: (n: number) => `${n} ${n === 1 ? "teammate" : "teammates"} — choose with ↑/↓ and press Enter`,
    none: "No one found",
  },
};

/** 멘션 입력: 초점은 글 칸에 두고 @ 뒤 글자로 거른 후보를 aria-activedescendant로 가리킨다. */
export function Mentions({ locale = "ko" }: { locale?: Locale }) {
  const x = MENTIONS_TEXT[locale];
  const PEOPLE = x.people;
  const id = useId();
  const [text, setText] = useState("");
  const [caret, setCaret] = useState(0);
  const [active, setActive] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const nextCaret = useRef<number | null>(null);
  useEffect(() => {
    if (nextCaret.current === null) return;
    area.current?.setSelectionRange(nextCaret.current, nextCaret.current);
    nextCaret.current = null;
  }, [text]);

  const match = text.slice(0, caret).match(/(^|\s)@([^\s@]*)$/);
  const query = match?.[2] ?? "";
  const options = match ? PEOPLE.filter((p) => p.toLowerCase().includes(query.toLowerCase())) : [];
  const open = !!match && !dismissed;
  const cur = Math.min(active, Math.max(options.length - 1, 0));

  const insert = (name: string) => {
    const start = caret - query.length - 1; // '@' 자리
    const next = `${text.slice(0, start)}@${name} ${text.slice(caret)}`;
    nextCaret.current = start + name.length + 2;
    setCaret(nextCaret.current);
    setText(next);
    setActive(0);
  };
  const onKey = (e: KeyboardEvent) => {
    if (!open) return;
    if (e.key === "Escape") {
      stop(e);
      setDismissed(true);
    } else if (options.length && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      setActive(e.key === "ArrowDown" ? Math.min(cur + 1, options.length - 1) : Math.max(cur - 1, 0));
    } else if (options.length && (e.key === "Enter" || e.key === "Tab")) {
      e.preventDefault();
      insert(options[cur]);
    }
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={`${id}-a`} className={labelCls}>
        {x.label}
      </label>
      <p id={`${id}-h`} className="mt-1 text-xs text-ink-muted">
        {x.hint}
      </p>
      <textarea
        ref={area}
        id={`${id}-a`}
        rows={3}
        value={text}
        aria-describedby={`${id}-h`}
        aria-controls={open && options.length ? `${id}-l` : undefined}
        aria-activedescendant={open && options.length ? `${id}-${cur}` : undefined}
        onChange={(e) => {
          setText(e.target.value);
          setCaret(e.target.selectionStart);
          setDismissed(false);
          setActive(0);
        }}
        onSelect={(e) => setCaret(e.currentTarget.selectionStart)}
        onKeyDown={onKey}
        className="mt-2 w-full resize-none rounded-xl border border-line bg-surface p-3 text-base text-ink focus:border-accent"
      />
      {open && options.length > 0 && (
        <ul id={`${id}-l`} role="listbox" aria-label={x.list} className="mt-1 rounded-xl border border-line bg-surface p-1">
          {options.map((p, i) => (
            <li
              key={p}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === cur}
              onMouseDown={(e) => {
                e.preventDefault(); // 칸의 초점을 잃지 않게
                insert(p);
              }}
              className={optionCls(false, i === cur)}
            >
              @{p}
            </li>
          ))}
        </ul>
      )}
      <Status>{open ? (options.length ? x.found(options.length) : x.none) : ""}</Status>
    </div>
  );
}

/* ───────── 글자 수 세기 ───────── */

const COUNT_TEXT = {
  ko: {
    remaining: (n: number) => `${n}자 남았어요`,
    over: (n: number) => `${n}자 넘었어요`,
    error: (max: number) => `신청 사유는 ${max}자 이내로 줄여 주세요`,
    sent: "보냈어요 (체험용이라 실제로 보내지 않아요)",
    label: "신청 사유",
    hint: "자 이내로 적어 주세요",
    threshold: "75%를 넘었을 때만 보이기(문턱)",
    submit: "보내기",
  },
  en: {
    remaining: (n: number) => `${n} ${n === 1 ? "character" : "characters"} remaining`,
    over: (n: number) => `${n} ${n === 1 ? "character" : "characters"} too many`,
    error: (max: number) => `Shorten the reason to ${max} characters or fewer`,
    sent: "Sent (this is a demo, so nothing was actually sent)",
    label: "Reason for request",
    hint: " characters max",
    threshold: "Show only after 75% (threshold)",
    submit: "Send",
  },
};

/** 글자 수 세기(GOV.UK·NHS): 넘겨도 막지 않고, 화면 낭독기에는 치기를 멈췄을 때 알린다. */
export function CharacterCount({ locale = "ko" }: { locale?: Locale }) {
  const x = COUNT_TEXT[locale];
  const id = useId();
  const MAX = 50;
  const [v, setV] = useState("");
  const [threshold, setThreshold] = useState(false);
  const [spoken, setSpoken] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const left = MAX - v.length;
  const countText = left >= 0 ? x.remaining(left) : x.over(-left);
  const visible = !threshold || v.length >= MAX * 0.75;
  useEffect(() => {
    if (!v) return;
    const t = setTimeout(() => setSpoken(countText), 1000); // shortcut: 멈춤을 1초로 정함, 실제 서비스는 사용자 시험으로 조정
    return () => clearTimeout(t);
  }, [v, countText]);

  return (
    <form
      noValidate
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        setError(left < 0 ? x.error(MAX) : "");
        setMsg(left < 0 ? "" : x.sent);
      }}
      className={`${panel} mx-auto max-w-md`}
    >
      <label htmlFor={`${id}-a`} className={labelCls}>
        {x.label}
      </label>
      <p id={`${id}-h`} className="mt-1 text-xs text-ink-muted">
        {MAX}
        {x.hint}
      </p>
      {error && (
        <p id={`${id}-e`} className="mt-1 text-sm font-semibold text-ink">
          <span aria-hidden="true">⚠ </span>
          {error}
        </p>
      )}
      <textarea
        id={`${id}-a`}
        rows={3}
        value={v}
        aria-invalid={left < 0 || undefined}
        aria-describedby={`${id}-h${error ? ` ${id}-e` : ""}`}
        onChange={(e) => setV(e.target.value)}
        className="mt-2 w-full resize-none rounded-xl border border-line bg-surface p-3 text-base text-ink focus:border-accent aria-invalid:border-2 aria-invalid:border-ink"
      />
      <p aria-hidden="true" className={`mt-1 min-h-5 text-sm tabular-nums ${left < 0 ? "font-semibold text-ink" : "text-ink-muted"}`} data-count>
        {visible ? countText : ""}
      </p>
      <p aria-live="polite" className="sr-only">
        {spoken}
      </p>
      <label className="mt-2 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={threshold} onChange={(e) => setThreshold(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        {x.threshold}
      </label>
      <button type="submit" className={`${primaryBtn} mt-3`}>
        {x.submit}
      </button>
      <Status>{msg}</Status>
    </form>
  );
}

/* ───────── 입력 덧붙임 묶음 ───────── */

const group = "mt-2 flex h-11 items-stretch overflow-hidden rounded-xl border border-line bg-surface focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent";
const addon = "flex shrink-0 items-center bg-plate px-3 text-sm text-ink-muted";

const INPUT_GROUP_TEXT = {
  ko: {
    site: "홈페이지",
    coupon: "쿠폰 코드",
    applied: (c: string) => `'${c}' 쿠폰을 적용했어요 (체험)`,
    empty: "쿠폰 코드를 넣어 주세요",
    apply: "적용",
    note: "덧붙임 글·버튼이 칸과 한 테두리 안에 있어요. 초점이 가면 묶음 전체에 초점 테두리가 생겨요.",
  },
  en: {
    site: "Website",
    coupon: "Coupon code",
    applied: (c: string) => `Applied coupon '${c}' (demo)`,
    empty: "Enter a coupon code",
    apply: "Apply",
    note: "The addon text and button sit inside the same border as the field. When the field gets focus, the whole group gets the focus ring.",
  },
};

/** 입력 덧붙임 묶음: 라벨·도움말은 묶음 바깥, 덧붙임 글은 aria-describedby로 칸에 잇는다(부트스트랩). */
export function InputGroup({ locale = "ko" }: { locale?: Locale }) {
  const x = INPUT_GROUP_TEXT[locale];
  const id = useId();
  const [coupon, setCoupon] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={`${id}-u`} className={labelCls}>
        {x.site}
      </label>
      <div className={group}>
        <span id={`${id}-p`} className={addon}>
          https://
        </span>
        <input id={`${id}-u`} aria-describedby={`${id}-p`} placeholder="example.com" className="min-w-0 flex-1 bg-transparent px-3 text-base text-ink focus-visible:outline-none" />
      </div>

      <label htmlFor={`${id}-c`} className={`${labelCls} mt-4`}>
        {x.coupon}
      </label>
      <div className={group}>
        <input id={`${id}-c`} value={coupon} onChange={(e) => setCoupon(e.target.value)} className="min-w-0 flex-1 bg-transparent px-3 text-base text-ink focus-visible:outline-none" />
        <button
          type="button"
          onClick={() => setMsg(coupon.trim() ? x.applied(coupon.trim()) : x.empty)}
          className="shrink-0 border-l border-line bg-plate px-4 text-sm font-semibold text-ink focus-visible:-outline-offset-2"
        >
          {x.apply}
        </button>
      </div>
      <p className="mt-1 text-xs text-ink-muted">{x.note}</p>
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 필드셋 ───────── */

const FIELDSET_TEXT = {
  ko: {
    ship: "배송 방법",
    options: ["택배", "퀵", "직접 받기"],
    same: "주문자 주소와 같아요",
    address: "받는 주소",
    street: "도로명 주소",
    detail: "상세 주소",
    off: "받는 주소 칸을 모두 껐어요 — 주문자 주소로 보내요",
  },
  en: {
    ship: "Shipping method",
    options: ["Standard", "Express courier", "Pick up in store"],
    same: "Same as billing address",
    address: "Delivery address",
    street: "Street address",
    detail: "Apt, suite, unit",
    off: "Turned off all delivery address fields — shipping to the billing address",
  },
};

/** 필드셋: legend가 묶음 이름, <fieldset disabled> 한 줄로 안의 칸이 모두 꺼진다(MDN). */
export function Fieldset({ locale = "ko" }: { locale?: Locale }) {
  const x = FIELDSET_TEXT[locale];
  const id = useId();
  const [same, setSame] = useState(false);
  const [ship, setShip] = useState(x.options[0]);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset className="rounded-xl border border-line p-3">
        <legend className="px-1 text-sm font-bold">{x.ship}</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {x.options.map((o) => (
            <label key={o} className="flex items-center gap-1.5 text-sm">
              <input type="radio" name={`${id}-ship`} checked={ship === o} onChange={() => setShip(o)} className="size-4 accent-[var(--accent)]" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-4 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={same} onChange={(e) => setSame(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        {x.same}
      </label>
      <fieldset disabled={same} className="mt-2 rounded-xl border border-line p-3 disabled:opacity-60">
        <legend className="px-1 text-sm font-bold">{x.address}</legend>
        <label htmlFor={`${id}-r`} className={labelCls}>
          {x.street}
        </label>
        <input id={`${id}-r`} className={`${field} mt-1`} />
        <label htmlFor={`${id}-d`} className={`${labelCls} mt-3`}>
          {x.detail}
        </label>
        <input id={`${id}-d`} className={`${field} mt-1`} />
      </fieldset>
      <Status>{same ? x.off : ""}</Status>
    </div>
  );
}

/* ───────── 제자리 편집 ───────── */

const INLINE_EDIT_TEXT = {
  ko: {
    initial: "새 프로젝트",
    empty: "이름을 적어 주세요",
    saved: "저장했어요",
    cancelled: "고치지 않고 돌아왔어요",
    label: "프로젝트 이름",
    save: "저장",
    cancel: "취소",
    rename: "프로젝트 이름 바꾸기",
    hint: "✎로 고치기, Enter 저장, Esc 취소",
  },
  en: {
    initial: "New project",
    empty: "Enter a name",
    saved: "Saved",
    cancelled: "Went back without changes",
    label: "Project name",
    save: "Save",
    cancel: "Cancel",
    rename: "Rename project",
    hint: "✎ to edit, Enter saves, Esc cancels",
  },
};

/** 제자리 편집: 글 ↔ 입력칸. Enter 저장, Esc 취소, 끝나면 '이름 바꾸기' 버튼으로 초점. */
export function InlineEdit({ locale = "ko" }: { locale?: Locale }) {
  const x = INLINE_EDIT_TEXT[locale];
  const id = useId();
  const [name, setName] = useState(x.initial);
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const editBtn = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const back = useRef(false);
  useEffect(() => {
    if (editing) input.current?.select();
    else if (back.current) editBtn.current?.focus();
    back.current = false;
  }, [editing]);

  const finish = (text: string) => {
    back.current = true;
    setEditing(false);
    setError("");
    setMsg(text);
  };
  const save = () => {
    if (!draft.trim()) return setError(x.empty);
    setName(draft.trim());
    finish(x.saved);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            save();
          }}
          className="mt-2"
        >
          <div className="flex gap-2">
            <input
              ref={input}
              value={draft}
              aria-labelledby={`${id}-l`}
              aria-invalid={!!error || undefined}
              aria-describedby={error ? `${id}-e` : undefined}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  stop(e);
                  finish(x.cancelled);
                }
              }}
              className={`${field} aria-invalid:border-2 aria-invalid:border-ink`}
            />
            <button type="submit" aria-label={x.save} className={`${primaryBtn} shrink-0 px-3`}>
              <span aria-hidden="true">✓</span>
            </button>
            <button type="button" aria-label={x.cancel} onClick={() => finish(x.cancelled)} className={`${secondaryBtn} shrink-0 px-3`}>
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          {error && (
            <p id={`${id}-e`} className="mt-1 text-sm font-semibold text-ink">
              <span aria-hidden="true">⚠ </span>
              {error}
            </p>
          )}
        </form>
      ) : (
        <div className="mt-2 flex h-11 items-center justify-between gap-2 rounded-xl px-1">
          <span className="truncate text-lg font-bold">{name}</span>
          <button
            ref={editBtn}
            type="button"
            aria-label={x.rename}
            onClick={() => {
              setDraft(name);
              setMsg("");
              setEditing(true);
            }}
            className="grid size-10 shrink-0 place-items-center rounded-xl hover:bg-plate"
          >
            <span aria-hidden="true">✎</span>
          </button>
        </div>
      )}
      <Status>{msg}</Status>
      <p className="text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}

/* ───────── 버튼 그룹 ───────── */

const BUTTON_GROUP_TEXT = {
  ko: {
    actions: [
      { label: "보관", done: "메일을 보관했어요" },
      { label: "읽지 않음 표시", done: "읽지 않음으로 표시했어요" },
      { label: "삭제", done: "메일을 휴지통으로 옮겼어요" },
    ],
    group: "메일 동작",
    demo: (done: string) => `${done} (체험)`,
    note: "버튼마다 Tab이 멈추고, 눌러도 눌린 채로 남지 않아요(토글 아님).",
  },
  en: {
    actions: [
      { label: "Archive", done: "Archived the email" },
      { label: "Mark as unread", done: "Marked as unread" },
      { label: "Delete", done: "Moved the email to Trash" },
    ],
    group: "Email actions",
    demo: (done: string) => `${done} (demo)`,
    note: "Tab stops on each button, and pressing one doesn't leave it pressed (not a toggle).",
  },
};

/** 버튼 그룹: role="group" 안의 실행 버튼. 눌린 상태(aria-pressed)가 없고 버튼마다 Tab이 멈춘다. */
export function ButtonGroup({ locale = "ko" }: { locale?: Locale }) {
  const x = BUTTON_GROUP_TEXT[locale];
  const MAIL_ACTIONS = x.actions;
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div role="group" aria-label={x.group} className="flex w-fit max-w-full">
        {MAIL_ACTIONS.map((a) => (
          <button
            key={a.label}
            type="button"
            onClick={() => setMsg(x.demo(a.done))}
            className="-ml-px h-10 border border-line bg-surface px-3 text-sm font-semibold text-ink first:ml-0 first:rounded-l-xl last:rounded-r-xl hover:bg-plate focus-visible:relative focus-visible:z-10"
          >
            {a.label}
          </button>
        ))}
      </div>
      <Status>{msg}</Status>
      <p className="text-xs text-ink-muted">{x.note}</p>
    </div>
  );
}
