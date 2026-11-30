"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, panelTitle, secondaryBtn } from "./ui";

// 콘텐츠 묶음(T-05 묶음 4)의 조작 UI. 실제 이동·저장 없이 체험만 한다.

const Status = ({ children }: { children: ReactNode }) => (
  <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
    {children}
  </p>
);

const radioCls = "flex items-center gap-1.5 text-sm";
const radioInput = "size-4 accent-[var(--accent)]";

/** 고르기 묶음(라디오) — 여러 조작 UI가 같은 모양으로 쓴다 */
function Choice<T extends string>({ legend, options, value, onChange }: { legend: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  const name = useId();
  return (
    <fieldset className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <legend className={`${panelTitle} mb-2`}>{legend}</legend>
      {options.map((o) => (
        <label key={o} className={radioCls}>
          <input type="radio" name={name} checked={value === o} onChange={() => onChange(o)} className={radioInput} />
          {o}
        </label>
      ))}
    </fieldset>
  );
}

const CARD_TEXT = {
  ko: {
    img: "바다 위로 지는 해",
    place: "강원 · 강릉",
    opened: "'경포 해변' 상세로 옮겼어요 (체험)",
    title: "경포 해변",
    desc: "해 질 녘 산책길이 예쁜 바다",
    unsaved: "저장을 풀었어요",
    saved: "저장했어요",
    save: "저장",
    hint: "카드 아무 곳이나 누르면 상세로, 저장은 따로 눌려요",
  },
  en: {
    img: "Sun setting over the sea",
    place: "Gangwon · Gangneung",
    opened: "Opened the 'Gyeongpo Beach' details (demo)",
    title: "Gyeongpo Beach",
    desc: "A beach with a lovely sunset walk",
    unsaved: "Removed from saved",
    saved: "Saved",
    save: "Save",
    hint: "Click anywhere on the card to open details; Save works on its own",
  },
};

/** 카드: 제목 링크를 카드 전체로 넓히고(::after), 저장 버튼은 그 위에 따로 눌린다. */
export function Card({ locale = "ko" }: { locale?: Locale }) {
  const x = CARD_TEXT[locale];
  const [saved, setSaved] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <div className="mx-auto max-w-xs">
      <article className="relative overflow-hidden rounded-xl border border-line bg-surface hover:border-ink-muted">
        <div role="img" aria-label={x.img} className="aspect-video bg-[linear-gradient(160deg,#ffb36b,#e0547a_55%,#3b3f8f)]" />
        <div className="p-4">
          <p className="text-sm text-ink-muted">{x.place}</p>
          <h3 className="mt-1 text-lg font-bold">
            <a
              href="#card-demo"
              onClick={(e) => {
                e.preventDefault();
                setMsg(x.opened);
              }}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-accent focus-visible:after:-outline-offset-2"
            >
              {x.title}
            </a>
          </h3>
          <p className="mt-1 text-sm">{x.desc}</p>
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => {
                setSaved(!saved);
                setMsg(saved ? x.unsaved : x.saved);
              }}
              className={`${secondaryBtn} relative z-10 h-9`}
            >
              <span aria-hidden="true">{saved ? "★ " : "☆ "}</span>
              {x.save}
            </button>
          </div>
        </div>
      </article>
      <Status>{msg || x.hint}</Status>
    </div>
  );
}

const LIST_TEXT = {
  ko: {
    people: [
      { name: "김하나", tel: "010-1234-5678", note: "디자인팀 · 오늘 생일" },
      { name: "박두리", tel: "010-2345-6789", note: "개발팀 · 재택 중" },
      { name: "이세나", tel: "010-3456-7890", note: "기획팀 · 회의 중" },
      { name: "최네오", tel: "010-4567-8901", note: "영업팀 · 출장 중" },
    ],
    lines: ["한 줄", "두 줄", "세 줄"],
    legend: "줄 수",
    label: "연락처",
    opened: (name: string) => `'${name}' 연락처를 열었어요 (체험)`,
  },
  en: {
    people: [
      { name: "Hana Kim", tel: "010-1234-5678", note: "Design · Birthday today" },
      { name: "Jun Park", tel: "010-2345-6789", note: "Engineering · Working from home" },
      { name: "Seoyeon Lee", tel: "010-3456-7890", note: "Product · In a meeting" },
      { name: "Minho Choi", tel: "010-4567-8901", note: "Sales · On a business trip" },
    ],
    lines: ["One-line", "Two-line", "Three-line"],
    legend: "Lines",
    label: "Contacts",
    opened: (name: string) => `Opened '${name}' contact (demo)`,
  },
};

/** 목록: 같은 줄을 위아래로. 줄 수(한·두·세 줄)를 바꿔 보고, 줄을 누르면 이동. */
export function List({ locale = "ko" }: { locale?: Locale }) {
  const x = LIST_TEXT[locale];
  const [lineIdx, setLineIdx] = useState(1);
  const [msg, setMsg] = useState("");
  const n = lineIdx + 1;
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <Choice legend={x.legend} options={x.lines} value={x.lines[lineIdx]} onChange={(v) => setLineIdx(x.lines.indexOf(v))} />
      <ul aria-label={x.label} className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface">
        {x.people.map((p) => (
          <li key={p.name} className="relative flex items-center gap-3 px-3 py-2.5 hover:bg-plate">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-sm font-bold text-accent">
              {p.name[0]}
            </span>
            <span className="min-w-0 flex-1">
              <a
                href="#list-demo"
                onClick={(e) => {
                  e.preventDefault();
                  setMsg(x.opened(p.name));
                }}
                className="block font-semibold after:absolute after:inset-0 after:content-['']"
              >
                {p.name}
              </a>
              {n >= 2 && <span className="block text-sm text-ink-muted tabular-nums">{p.tel}</span>}
              {n >= 3 && <span className="block truncate text-sm text-ink-muted">{p.note}</span>}
            </span>
            <span aria-hidden="true" className="text-ink-muted">
              ›
            </span>
          </li>
        ))}
      </ul>
      <Status>{msg}</Status>
    </div>
  );
}

type FileNode = { name: string; children?: FileNode[] };
const TREE_TEXT = {
  ko: {
    files: [
      { name: "문서", children: [{ name: "보고서.pdf" }, { name: "사진", children: [{ name: "여행.jpg" }, { name: "가족.jpg" }] }] },
      { name: "음악", children: [{ name: "노래.mp3" }] },
      { name: "메모.txt" },
    ] as FileNode[],
    opened: (name: string) => `'${name}'을(를) 열었어요 (체험)`,
    label: "내 파일",
    hint: "↑/↓ 이동, → 펼치기·첫 자식, ← 접기·부모로, Home/End, Enter 열기",
  },
  en: {
    files: [
      { name: "Documents", children: [{ name: "Report.pdf" }, { name: "Photos", children: [{ name: "Trip.jpg" }, { name: "Family.jpg" }] }] },
      { name: "Music", children: [{ name: "Song.mp3" }] },
      { name: "Notes.txt" },
    ] as FileNode[],
    opened: (name: string) => `Opened '${name}' (demo)`,
    label: "My files",
    hint: "↑/↓ move, → expand · first child, ← collapse · parent, Home/End, Enter opens",
  },
};
type Row = { path: string; node: FileNode; parent: string | null };

/** 트리 뷰(APG): 트리에 Tab 한 번, ↑/↓·→/←·Home/End·Enter. (글자로 건너뛰기는 한글 입력기와 맞지 않아 뺐다) */
export function TreeView({ locale = "ko" }: { locale?: Locale }) {
  const x = TREE_TEXT[locale];
  const FILES = x.files;
  const [open, setOpen] = useState<Set<string>>(() => new Set([FILES[0].name]));
  const [focused, setFocused] = useState(FILES[0].name);
  const [selected, setSelected] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const refs = useRef(new Map<string, HTMLLIElement | null>());
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) refs.current.get(focused)?.focus();
    moved.current = false;
  }, [focused]);

  const rows: Row[] = [];
  const walk = (nodes: FileNode[], parent: string | null) =>
    nodes.forEach((node) => {
      const path = parent ? `${parent}/${node.name}` : node.name;
      rows.push({ path, node, parent });
      if (node.children && open.has(path)) walk(node.children, path);
    });
  walk(FILES, null);

  const go = (path: string) => {
    moved.current = true;
    setFocused(path);
  };
  const toggle = (path: string, to: boolean) => setOpen((s) => (to ? new Set(s).add(path) : new Set([...s].filter((p) => p !== path))));
  const activate = (r: Row) => {
    if (r.node.children) toggle(r.path, !open.has(r.path));
    else {
      setSelected(r.path);
      setMsg(x.opened(r.node.name));
    }
  };
  const onKey = (e: KeyboardEvent) => {
    const i = rows.findIndex((r) => r.path === focused);
    const r = rows[i];
    const isOpen = !!r.node.children && open.has(r.path);
    const act: Record<string, () => void> = {
      ArrowDown: () => i < rows.length - 1 && go(rows[i + 1].path),
      ArrowUp: () => i > 0 && go(rows[i - 1].path),
      Home: () => go(rows[0].path),
      End: () => go(rows[rows.length - 1].path),
      ArrowRight: () => (isOpen ? go(rows[i + 1].path) : r.node.children && toggle(r.path, true)),
      ArrowLeft: () => (isOpen ? toggle(r.path, false) : r.parent && go(r.parent)),
      Enter: () => activate(r),
    };
    if (act[e.key]) {
      e.preventDefault();
      act[e.key]();
    }
  };

  const render = (nodes: FileNode[], parent: string | null, level: number): ReactNode =>
    nodes.map((node) => {
      const path = parent ? `${parent}/${node.name}` : node.name;
      const isOpen = open.has(path);
      return (
        <li
          key={path}
          ref={(el) => {
            refs.current.set(path, el);
          }}
          role="treeitem"
          aria-label={node.name} // 이름에 하위 항목 글이 섞이지 않게
          aria-expanded={node.children ? isOpen : undefined}
          aria-selected={node.children ? undefined : selected === path}
          tabIndex={focused === path ? 0 : -1}
          onClick={(e) => {
            e.stopPropagation();
            setFocused(path);
            activate({ path, node, parent });
          }}
          className="cursor-pointer focus-visible:outline-none [&:focus-visible>span]:outline-2 [&:focus-visible>span]:outline-accent [&:focus-visible>span]:-outline-offset-2"
        >
          <span
            style={{ paddingLeft: 8 + level * 20 }}
            className={`flex h-9 items-center gap-1.5 rounded-lg pr-2 text-sm hover:bg-plate ${selected === path ? "bg-accent-soft font-semibold text-accent" : ""}`}
          >
            <span aria-hidden="true" className="w-3 text-ink-muted">
              {node.children ? (isOpen ? "▾" : "▸") : ""}
            </span>
            <span aria-hidden="true">{node.children ? "📁" : "📄"}</span>
            {node.name}
          </span>
          {node.children && isOpen && <ul role="group">{render(node.children, path, level + 1)}</ul>}
        </li>
      );
    });

  return (
    <div className={`${panel} mx-auto max-w-xs`}>
      <ul role="tree" aria-label={x.label} onKeyDown={onKey} className="rounded-xl border border-line bg-surface p-1">
        {render(FILES, null, 0)}
      </ul>
      <Status>{msg}</Status>
      <p className="text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}

const TIMELINE_TEXT = {
  ko: {
    events: [
      { at: "2026-12-01T09:12", when: "12월 1일 오전 9:12", what: "주문 접수", where: "온라인 상점" },
      { at: "2026-12-01T16:40", when: "12월 1일 오후 4:40", what: "상품 출고", where: "이천 물류센터" },
      { at: "2026-12-02T07:05", when: "12월 2일 오전 7:05", what: "배송 출발", where: "서울 성동 대리점" },
      { at: "2026-12-02T14:10", when: "12월 2일 오후 2:10", what: "배송 완료", where: "문 앞에 두었어요" },
    ],
    label: "배송 기록",
    current: "현재",
    restart: "처음으로",
    next: "다음 소식 받기",
    added: (what: string) => `새 기록: ${what}`,
  },
  en: {
    events: [
      { at: "2026-12-01T09:12", when: "Dec 1, 9:12 AM", what: "Order received", where: "Online store" },
      { at: "2026-12-01T16:40", when: "Dec 1, 4:40 PM", what: "Shipped", where: "Icheon fulfillment center" },
      { at: "2026-12-02T07:05", when: "Dec 2, 7:05 AM", what: "Out for delivery", where: "Seongdong, Seoul depot" },
      { at: "2026-12-02T14:10", when: "Dec 2, 2:10 PM", what: "Delivered", where: "Left at your door" },
    ],
    label: "Delivery history",
    current: "Current",
    restart: "Start over",
    next: "Get next update",
    added: (what: string) => `New update: ${what}`,
  },
};

/** 타임라인: 최신이 위. '다음 소식'을 누르면 새 기록이 맨 위에 붙고 한 번 알린다. */
export function Timeline({ locale = "ko" }: { locale?: Locale }) {
  const x = TIMELINE_TEXT[locale];
  const events = x.events;
  const [count, setCount] = useState(2);
  const shown = events.slice(0, count).reverse();
  const done = count === events.length;
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <ol aria-label={x.label} className="rounded-xl border border-line bg-surface p-4">
        {shown.map((e, i) => (
          <li key={e.at} aria-current={i === 0 ? "step" : undefined} className="relative flex gap-3 pb-4 last:pb-0">
            <span aria-hidden="true" className="relative flex w-3 shrink-0 justify-center">
              <span className={`mt-1.5 size-3 rounded-full ${i === 0 ? "bg-accent" : "border-2 border-ink-muted bg-surface"}`} />
              {i < shown.length - 1 && <span className="absolute top-5 -bottom-3 w-0.5 bg-line" />}
            </span>
            <div>
              <p className="font-semibold">
                {e.what}
                {i === 0 && <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-xs text-accent">{x.current}</span>}
              </p>
              <p className="text-sm text-ink-muted">
                <time dateTime={e.at}>{e.when}</time> · {e.where}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className={`${secondaryBtn} mt-3 h-9`} onClick={() => setCount(done ? 2 : count + 1)}>
        {done ? x.restart : x.next}
      </button>
      <Status>{count > 2 ? x.added(events[count - 1].what) : ""}</Status>
    </div>
  );
}

const DIVIDER_TEXT = {
  ko: {
    groups: [
      { title: "계정", rows: ["프로필", "비밀번호"] },
      { title: "알림", rows: ["푸시 알림", "이메일 알림"] },
      { title: "개인정보", rows: ["위치 정보", "광고 맞춤"] },
    ],
    divide: ["묶음 사이만", "선 없이 여백만", "줄마다 선"],
    legend: "구분 방법",
    group: "설정",
    status: ["구분선 2개 — 묶음이 또렷해요", "선 없이 여백과 제목만으로도 묶음이 보여요", "선이 많아 묶음 사이 선이 묻혀요 (나쁜 예)"],
  },
  en: {
    groups: [
      { title: "Account", rows: ["Profile", "Password"] },
      { title: "Notifications", rows: ["Push notifications", "Email notifications"] },
      { title: "Privacy", rows: ["Location", "Personalized ads"] },
    ],
    divide: ["Between groups only", "Spacing, no lines", "Line on every row"],
    legend: "How to separate",
    group: "Settings",
    status: [
      "2 dividers — the groups stand out",
      "Spacing and headings alone show the groups",
      "Too many lines bury the ones between groups (bad example)",
    ],
  },
};

/** 구분선: 묶음 사이에만 <hr> / 여백만 / 줄마다 선(나쁜 예)을 바꿔 비교. */
export function Divider({ locale = "ko" }: { locale?: Locale }) {
  const x = DIVIDER_TEXT[locale];
  const [modeIdx, setModeIdx] = useState(0);
  const mode = x.divide[modeIdx];
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <Choice legend={x.legend} options={x.divide} value={mode} onChange={(v) => setModeIdx(x.divide.indexOf(v))} />
      <div aria-label={x.group} role="group" className="mt-3 rounded-xl border border-line bg-surface p-4">
        {x.groups.map((g, gi) => (
          <div key={g.title}>
            {gi > 0 && (modeIdx === 1 ? <div className="h-5" /> : <hr className="my-3 border-line" />)}
            <p className={panelTitle}>{g.title}</p>
            {g.rows.map((r, ri) => (
              <p key={r} className={`py-2 text-sm ${modeIdx === 2 && ri > 0 ? "border-t border-line" : ""}`}>
                {r}
              </p>
            ))}
          </div>
        ))}
      </div>
      <Status>{x.status[modeIdx]}</Status>
    </div>
  );
}

const TAG_TEXT = {
  ko: {
    posts: [
      { title: "버튼 이름 짓는 법", tags: ["디자인", "글쓰기"] },
      { title: "작은 화면 표 만들기", tags: ["디자인", "모바일"] },
      { title: "초점 윤곽선 지키기", tags: ["접근성"] },
      { title: "손가락 크기와 누르기", tags: ["모바일", "접근성"] },
    ],
    filters: ["디자인", "모바일"],
    removed: (t: string, n: number) => `'${t}' 태그를 뺐어요 — 글 ${n}개`,
    active: "거른 조건",
    remove: (t: string) => `${t} 태그 빼기`,
    reset: "조건 다시 걸기",
    list: "글 목록",
    category: "분류",
  },
  en: {
    posts: [
      { title: "How to name buttons", tags: ["Design", "Writing"] },
      { title: "Tables on small screens", tags: ["Design", "Mobile"] },
      { title: "Keeping focus outlines", tags: ["Accessibility"] },
      { title: "Finger size and tapping", tags: ["Mobile", "Accessibility"] },
    ],
    filters: ["Design", "Mobile"],
    removed: (t: string, n: number) => `Removed the '${t}' tag — ${n} ${n === 1 ? "post" : "posts"}`,
    active: "Active filters",
    remove: (t: string) => `Remove ${t} tag`,
    reset: "Reapply filters",
    list: "Posts",
    category: "Categories",
  },
};
const tagCls = "inline-flex h-6 items-center rounded px-2 text-xs font-semibold bg-plate text-ink";

/** 태그: 글마다 누를 수 없는 분류 이름표 + 위쪽 '거른 조건'은 × 로 빼는 태그. */
export function Tag({ locale = "ko" }: { locale?: Locale }) {
  const x = TAG_TEXT[locale];
  const POSTS = x.posts;
  const [filters, setFilters] = useState(x.filters);
  const [msg, setMsg] = useState("");
  const listRef = useRef<HTMLParagraphElement>(null);
  const shown = POSTS.filter((p) => filters.every((f) => p.tags.includes(f)));
  const remove = (t: string) => {
    const next = filters.filter((f) => f !== t);
    setFilters(next);
    const n = POSTS.filter((p) => next.every((f) => p.tags.includes(f))).length;
    setMsg(x.removed(t, n));
    listRef.current?.focus(); // 지운 버튼이 사라지므로 묶음 제목으로 초점을 옮긴다
  };
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <p ref={listRef} tabIndex={-1} className={panelTitle}>
        {x.active}
      </p>
      <ul aria-label={x.active} className="mt-2 flex min-h-8 flex-wrap gap-2">
        {filters.map((f) => (
          <li key={f} className="inline-flex h-8 items-center gap-1 rounded-full border border-line bg-surface pr-1 pl-3 text-sm font-semibold">
            {f}
            <button type="button" aria-label={x.remove(f)} onClick={() => remove(f)} className="grid size-6 place-items-center rounded-full hover:bg-plate">
              <span aria-hidden="true">×</span>
            </button>
          </li>
        ))}
        {!filters.length && (
          <li>
            <button type="button" className="h-8 text-sm text-accent underline" onClick={() => setFilters(x.filters)}>
              {x.reset}
            </button>
          </li>
        )}
      </ul>
      <ul aria-label={x.list} className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface">
        {shown.map((p) => (
          <li key={p.title} className="px-3 py-2.5">
            <p className="text-sm font-semibold">{p.title}</p>
            <ul aria-label={x.category} className="mt-1.5 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <li key={t} className={tagCls}>
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <Status>{msg}</Status>
    </div>
  );
}

const DESC_TEXT = {
  ko: {
    order: [
      ["받는 사람", "김하나"],
      ["연락처", "010-1234-5678"],
      ["배송지", "서울시 성동구 왕십리로 12, 3층"],
      ["결제 수단", "신용카드 (일시불)"],
    ],
    title: "주문 내용 확인",
    change: "바꾸기",
    going: (k: string) => `'${k}'을(를) 바꾸러 가요 (체험)`,
  },
  en: {
    order: [
      ["Recipient", "Hana Kim"],
      ["Phone", "(555) 123-4567"],
      ["Address", "3F, 12 Wangsimni-ro, Seongdong-gu, Seoul"],
      ["Payment", "Credit card (paid in full)"],
    ],
    title: "Review your order",
    change: "Change",
    going: (k: string) => `Going to change '${k}' (demo)`,
  },
};

/** 설명 목록: <dl>의 이름·값 짝 + 줄마다 '바꾸기'(숨은 글로 대상 이름). 넓으면 세 칸, 좁으면 쌓기. */
export function DescriptionList({ locale = "ko" }: { locale?: Locale }) {
  const x = DESC_TEXT[locale];
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <h3 className="font-bold">{x.title}</h3>
      <dl className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface px-4">
        {x.order.map(([k, v]) => (
          <div key={k} className="grid gap-x-3 py-3 text-sm min-[440px]:grid-cols-[6rem_1fr_auto]">
            <dt className="font-semibold text-ink-muted">{k}</dt>
            <dd className="mt-0.5 min-[440px]:mt-0">{v}</dd>
            <dd className="mt-1 min-[440px]:mt-0">
              <a
                href="#description-list-demo"
                onClick={(e) => {
                  e.preventDefault();
                  setMsg(x.going(k));
                }}
                className="text-accent underline"
              >
                {x.change}<span className="sr-only"> {k}</span>
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <Status>{msg}</Status>
    </div>
  );
}

type Stat = { name: string; value: string; diff: number; vs: string; lowGood?: boolean };
const STAT_TEXT: Record<Locale, { legend: string; periods: string[]; stats: Stat[][]; label: string; changed: (p: string) => string; up: string; down: string; good: string; check: string }> = {
  ko: {
    legend: "기간",
    periods: ["오늘", "이번 주"],
    stats: [
      [
        { name: "매출", value: "1,240만 원", diff: 12, vs: "어제보다" },
        { name: "주문", value: "318건", diff: -4, vs: "어제보다" },
        { name: "반품률", value: "1.8%", diff: -0.3, vs: "어제보다", lowGood: true },
      ],
      [
        { name: "매출", value: "7,980만 원", diff: 6, vs: "지난주보다" },
        { name: "주문", value: "2,104건", diff: 9, vs: "지난주보다" },
        { name: "반품률", value: "2.1%", diff: 0.4, vs: "지난주보다", lowGood: true },
      ],
    ],
    label: "핵심 지표",
    changed: (p) => `${p} 기준으로 바꿨어요`,
    up: "올랐어요",
    down: "내렸어요",
    good: "좋아요",
    check: "살펴보세요",
  },
  en: {
    legend: "Period",
    periods: ["Today", "This week"],
    stats: [
      [
        { name: "Revenue", value: "$12,400", diff: 12, vs: "vs yesterday" },
        { name: "Orders", value: "318", diff: -4, vs: "vs yesterday" },
        { name: "Return rate", value: "1.8%", diff: -0.3, vs: "vs yesterday", lowGood: true },
      ],
      [
        { name: "Revenue", value: "$79,800", diff: 6, vs: "vs last week" },
        { name: "Orders", value: "2,104", diff: 9, vs: "vs last week" },
        { name: "Return rate", value: "2.1%", diff: 0.4, vs: "vs last week", lowGood: true },
      ],
    ],
    label: "Key metrics",
    changed: (p) => `Switched to ${p.toLowerCase()}`,
    up: "up",
    down: "down",
    good: "Good",
    check: "Worth a look",
  },
};

/** 통계 카드: 이름·큰 숫자·변화(▲/▼ + 글). 오름이 늘 좋은 건 아니라 좋고 나쁨은 글로 함께. */
export function StatCard({ locale = "ko" }: { locale?: Locale }) {
  const x = STAT_TEXT[locale];
  const [period, setPeriod] = useState(x.periods[0]);
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <Choice
        legend={x.legend}
        options={x.periods}
        value={period}
        onChange={(p) => {
          setPeriod(p);
          setMsg(x.changed(p));
        }}
      />
      <ul aria-label={x.label} className="mt-3 grid gap-2 min-[440px]:grid-cols-3">
        {x.stats[x.periods.indexOf(period)].map((s) => {
          const up = s.diff > 0;
          const good = s.lowGood ? !up : up;
          return (
            <li key={s.name} className="rounded-xl border border-line bg-surface p-3">
              <h3 className="text-sm font-semibold text-ink-muted">{s.name}</h3>
              <p className="mt-1 text-2xl font-bold tabular-nums">{s.value}</p>
              <p className="mt-1 text-xs tabular-nums">
                <span aria-hidden="true" className={good ? "text-accent" : "text-ink"}>
                  {up ? "▲" : "▼"} {Math.abs(s.diff)}%
                </span>
                {locale === "ko" ? (
                  <span className="sr-only">
                    {s.vs} {Math.abs(s.diff)}% {up ? x.up : x.down}
                  </span>
                ) : (
                  <span className="sr-only">
                    {up ? x.up : x.down} {Math.abs(s.diff)}% {s.vs}
                  </span>
                )}
                <span aria-hidden="true" className="text-ink-muted">
                  {" "}
                  {s.vs} · {good ? x.good : x.check}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
      <Status>{msg}</Status>
    </div>
  );
}

const SHOT_BG = [
  "linear-gradient(160deg,#dfe9f5,#8fb1d6 50%,#3d5a80)",
  "linear-gradient(160deg,#c9e7a8,#5a9e5c 55%,#24452b)",
  "linear-gradient(160deg,#ffb36b,#e0547a 55%,#3b3f8f)",
  "linear-gradient(170deg,#2b2d5c,#6a3d8f 50%,#f2a65a)",
  "linear-gradient(160deg,#f5e3c3,#c99a5b 55%,#5c3d1e)",
];
const GALLERY_TEXT = {
  ko: {
    alts: ["앞모습", "옆모습", "뒷모습", "손잡이 확대", "메고 있는 모습"],
    main: (alt: string) => `가방 ${alt}`,
    caption: (n: number, total: number, alt: string) => `사진 ${n} / ${total} · ${alt}`,
    thumbs: "작은 사진",
    thumb: (n: number, alt: string) => `사진 ${n}: ${alt}`,
  },
  en: {
    alts: ["Front", "Side", "Back", "Handle close-up", "Worn on the shoulder"],
    main: (alt: string) => `Bag, ${alt.toLowerCase()} view`,
    caption: (n: number, total: number, alt: string) => `Photo ${n} of ${total} · ${alt}`,
    thumbs: "Thumbnails",
    thumb: (n: number, alt: string) => `Photo ${n}: ${alt}`,
  },
};

/** 이미지 갤러리: 큰 사진 + 작은 사진 줄. 작은 사진은 이름 있는 버튼, 지금 보이는 것에 aria-current. */
export function ImageGallery({ locale = "ko" }: { locale?: Locale }) {
  const x = GALLERY_TEXT[locale];
  const SHOTS = x.alts.map((alt, i) => ({ alt, bg: SHOT_BG[i] }));
  const [at, setAt] = useState(0);
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <figure>
        <div role="img" aria-label={x.main(SHOTS[at].alt)} className="aspect-[4/3] w-full rounded-xl" style={{ background: SHOTS[at].bg }} />
        <figcaption className="mt-2 text-sm text-ink-muted">
          {x.caption(at + 1, SHOTS.length, SHOTS[at].alt)}
        </figcaption>
      </figure>
      <ul aria-label={x.thumbs} className="mt-3 grid grid-cols-5 gap-2">
        {SHOTS.map((s, i) => (
          <li key={s.alt}>
            <button
              type="button"
              aria-label={x.thumb(i + 1, s.alt)}
              aria-current={i === at ? "true" : undefined}
              onClick={() => setAt(i)}
              className={`block aspect-square w-full rounded-lg ring-offset-2 ring-offset-plate ${i === at ? "ring-2 ring-accent" : "opacity-80 hover:opacity-100"}`}
              style={{ background: s.bg }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
const PLANS: Record<string, string[]> = {
  "2026-12-3": ["10:00 팀 회의", "15:00 디자인 검토"],
  "2026-12-8": ["11:30 치과 예약"],
  "2026-12-15": ["14:00 분기 발표", "16:00 회고", "18:30 저녁 약속"],
  "2026-12-24": ["19:00 송년회"],
  "2026-12-31": ["하루 종일 휴가"],
};
const TODAY = new Date(2026, 11, 3); // 체험 기준 날짜
const ymd = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const md = (d: Date) => `${d.getMonth() + 1}월 ${d.getDate()}일 ${WEEK[d.getDay()]}요일`;
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const CALENDAR_TEXT = {
  ko: {
    week: WEEK,
    plans: PLANS,
    md,
    prev: "이전 달",
    next: "다음 달",
    title: (y: number, m: number) => `${y}년 ${m + 1}월 일정`,
    today: ", 오늘",
    count: (n: number) => (n ? `일정 ${n}개` : "일정 없음"),
    dayTitle: (d: Date) => `${md(d)} 일정`,
    none: "일정이 없어요",
    pick: "날짜를 누르거나 Enter로 그날 일정을 봐요",
    keys: "←/→ 하루, ↑/↓ 한 주, PageUp/PageDown 한 달, Enter로 그날 보기",
  },
  en: {
    week: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    plans: {
      "2026-12-3": ["10:00 AM Team meeting", "3:00 PM Design review"],
      "2026-12-8": ["11:30 AM Dentist appointment"],
      "2026-12-15": ["2:00 PM Quarterly presentation", "4:00 PM Retrospective", "6:30 PM Dinner plans"],
      "2026-12-24": ["7:00 PM Year-end party"],
      "2026-12-31": ["All day Vacation"],
    } as Record<string, string[]>,
    md: (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
    prev: "Previous month",
    next: "Next month",
    title: (y: number, m: number) => `${new Date(y, m, 1).toLocaleDateString("en-US", { month: "short", year: "numeric" })} events`,
    today: ", today",
    count: (n: number) => (n ? `${n} ${n === 1 ? "event" : "events"}` : "no events"),
    dayTitle: (d: Date) => `Events on ${d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}`,
    none: "No events",
    pick: "Click a date or press Enter to see that day's events",
    keys: "←/→ one day, ↑/↓ one week, PageUp/PageDown one month, Enter to view the day",
  },
};

/** 캘린더(월 보기): 칸에 일정 점, 칸 이름에 날짜·요일·일정 수. APG 날짜 격자 키(←/→·↑/↓·Home/End·PageUp/Down), Enter로 그날 일정. */
export function Calendar({ locale = "ko" }: { locale?: Locale }) {
  const tx = CALENDAR_TEXT[locale];
  const PLANS = tx.plans;
  const md = tx.md;
  const id = useId();
  const [active, setActive] = useState(TODAY);
  const [day, setDay] = useState<Date | null>(null);
  const grid = useRef<HTMLTableElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    moved.current = false;
  }, [active]);

  const y = active.getFullYear();
  const m = active.getMonth();
  const first = new Date(y, m, 1);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(first, i - first.getDay()));
  const weeks = Array.from({ length: cells[35].getMonth() === m ? 6 : 5 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  const go = (d: Date) => {
    moved.current = true;
    setActive(d);
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, () => Date> = {
      ArrowLeft: () => addDays(active, -1),
      ArrowRight: () => addDays(active, 1),
      ArrowUp: () => addDays(active, -7),
      ArrowDown: () => addDays(active, 7),
      Home: () => addDays(active, -active.getDay()),
      End: () => addDays(active, 6 - active.getDay()),
      PageUp: () => new Date(y, m - 1, Math.min(active.getDate(), 28)),
      PageDown: () => new Date(y, m + 1, Math.min(active.getDate(), 28)),
    };
    if (map[e.key]) {
      e.preventDefault();
      go(map[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setDay(active);
    }
  };
  const plans = day ? (PLANS[ymd(day)] ?? []) : [];

  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <div className="flex items-center justify-between">
        <button type="button" aria-label={tx.prev} onClick={() => setActive(new Date(y, m - 1, 1))} className="size-9 rounded-lg hover:bg-plate">
          ‹
        </button>
        <h3 id={`${id}-m`} aria-live="polite" className="font-semibold">
          {tx.title(y, m)}
        </h3>
        <button type="button" aria-label={tx.next} onClick={() => setActive(new Date(y, m + 1, 1))} className="size-9 rounded-lg hover:bg-plate">
          ›
        </button>
      </div>
      <table ref={grid} role="grid" aria-labelledby={`${id}-m`} onKeyDown={onKey} className="mt-1 w-full table-fixed text-center text-sm">
        <thead>
          <tr>
            {tx.week.map((w) => (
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
                const out = d.getMonth() !== m;
                const n = PLANS[ymd(d)]?.length ?? 0;
                const today = ymd(d) === ymd(TODAY);
                const open = day && ymd(d) === ymd(day);
                return (
                  <td
                    key={ymd(d)}
                    role="gridcell"
                    tabIndex={ymd(d) === ymd(active) ? 0 : -1}
                    aria-selected={!!open}
                    aria-current={today ? "date" : undefined}
                    aria-label={`${md(d)}${today ? tx.today : ""}, ${tx.count(n)}`}
                    onClick={() => {
                      setActive(d);
                      setDay(d);
                    }}
                    className={`h-11 cursor-pointer align-top ${out ? "text-ink-muted/50" : ""}`}
                  >
                    <span
                      className={`mx-auto mt-0.5 grid size-7 place-items-center rounded-full ${open ? "bg-accent font-bold text-accent-ink" : today ? "ring-2 ring-ink ring-inset" : "hover:bg-plate"}`}
                    >
                      {d.getDate()}
                    </span>
                    <span aria-hidden="true" className="flex h-2 justify-center gap-0.5">
                      {Array.from({ length: Math.min(n, 3) }, (_, i) => (
                        <span key={i} className="size-1.5 rounded-full bg-accent" />
                      ))}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 rounded-xl border border-line bg-surface p-3">
        {day ? (
          <>
            <h4 className="text-sm font-bold">{tx.dayTitle(day)}</h4>
            {plans.length ? (
              <ul className="mt-1 space-y-0.5 text-sm">
                {plans.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-ink-muted">{tx.none}</p>
            )}
          </>
        ) : (
          <p className="text-sm text-ink-muted">{tx.pick}</p>
        )}
      </div>
      <Status>{day ? `${md(day)}, ${tx.count(plans.length)}` : ""}</Status>
      <p className="text-xs text-ink-muted">{tx.keys}</p>
    </div>
  );
}

const CODE = ["npm install pretendard", "npx next dev --port 3000 --experimental-https --turbopack"];

const CODE_TEXT = {
  ko: {
    caption: "bash · 설치 명령어",
    wrap: "줄 바꿈",
    copied: "복사됨 ✓",
    copy: "코드 복사",
    done: "명령어 2줄을 복사했어요",
    fail: "복사하지 못했어요. 코드를 끌어 골라 ⌘C(Ctrl+C)로 복사해 주세요",
  },
  en: {
    caption: "bash · Install command",
    wrap: "Wrap lines",
    copied: "Copied ✓",
    copy: "Copy code",
    done: "Copied 2 lines of commands",
    fail: "Couldn't copy. Drag to select the code and copy it with ⌘C (Ctrl+C)",
  },
};

/** 코드 블록: <pre><code> 고정폭, 상자 안 가로 스크롤(tabindex=0 + 이름), 줄 바꿈 켜기, 복사(프롬프트 $ 제외). */
export function CodeBlock({ locale = "ko" }: { locale?: Locale }) {
  const x = CODE_TEXT[locale];
  const id = useId();
  const [wrap, setWrap] = useState(false);
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  useEffect(() => {
    if (state !== "done") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE.join("\n"));
      setState("done");
    } catch {
      setState("fail");
    }
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <figure className="overflow-hidden rounded-xl border border-line bg-surface">
        <figcaption className="flex items-center justify-between gap-2 border-b border-line py-1.5 pr-1.5 pl-3">
          <span id={`${id}-cap`} className="text-xs font-semibold text-ink-muted">
            {x.caption}
          </span>
          <span className="flex gap-1">
            <button type="button" aria-pressed={wrap} onClick={() => setWrap(!wrap)} className="h-8 rounded-lg px-2 text-xs font-semibold hover:bg-plate aria-pressed:bg-accent-soft aria-pressed:text-accent">
              {x.wrap}
            </button>
            <button type="button" onClick={copy} className="h-8 rounded-lg px-2 text-xs font-semibold hover:bg-plate">
              {state === "done" ? x.copied : x.copy}
            </button>
          </span>
        </figcaption>
        <pre
          tabIndex={0}
          aria-labelledby={`${id}-cap`}
          className={`overflow-x-auto p-3 font-mono text-[13px] leading-6 ${wrap ? "break-all whitespace-pre-wrap" : ""}`}
        >
          <code>
            {CODE.map((line, i) => (
              <span key={i} className="block">
                <span aria-hidden="true" className="text-ink-muted select-none">
                  ${" "}
                </span>
                {line}
              </span>
            ))}
          </code>
        </pre>
      </figure>
      <Status>
        {state === "done" && x.done}
        {state === "fail" && x.fail}
      </Status>
    </div>
  );
}

const KANBAN_TEXT = {
  ko: {
    cols: [
      { name: "할 일", to: "할 일로" },
      { name: "진행 중", to: "진행 중으로" },
      { name: "완료", to: "완료로" },
    ],
    tasks: [
      { t: "디자인 검토", c: 0 },
      { t: "문구 다듬기", c: 0 },
      { t: "로그인 화면", c: 1 },
      { t: "아이콘 정리", c: 2 },
    ],
    moved: (t: string, to: string) => `'${t}'을(를) ${to} 옮겼어요`,
    noCol: (t: string, prev: boolean) => `'${t}' ${prev ? "앞" : "뒤"} 열 없음`,
    moveTo: (t: string, to: string) => `'${t}' ${to} 옮기기`,
    board: "프로젝트 보드",
    hint: "카드를 끌거나, ◀/▶ 버튼으로 옆 열로 옮겨요",
  },
  en: {
    cols: [
      { name: "To do", to: "To do" },
      { name: "In progress", to: "In progress" },
      { name: "Done", to: "Done" },
    ],
    tasks: [
      { t: "Design review", c: 0 },
      { t: "Polish copy", c: 0 },
      { t: "Login screen", c: 1 },
      { t: "Clean up icons", c: 2 },
    ],
    moved: (t: string, to: string) => `Moved '${t}' to ${to}`,
    noCol: (t: string, prev: boolean) => `No ${prev ? "previous" : "next"} column for '${t}'`,
    moveTo: (t: string, to: string) => `Move '${t}' to ${to}`,
    board: "Project board",
    hint: "Drag a card, or use the ◀/▶ buttons to move it to the next column",
  },
};

/** 칸반 보드: 열 사이로 카드를 끌거나, 끌기 대신 ◀/▶ 버튼으로 옮긴다(WCAG 2.5.7). 초점은 옮긴 카드를 따라간다. */
export function KanbanBoard({ locale = "ko" }: { locale?: Locale }) {
  const x = KANBAN_TEXT[locale];
  const COLS = x.cols;
  const [tasks, setTasks] = useState(x.tasks);
  const [drag, setDrag] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const refs = useRef(new Map<string, HTMLButtonElement | null>());
  const refocus = useRef<string | null>(null);
  useEffect(() => {
    if (refocus.current) refs.current.get(refocus.current)?.focus();
    refocus.current = null;
  }, [tasks]);

  const move = (t: string, c: number, viaKey?: "prev" | "next") => {
    const from = tasks.find((x) => x.t === t)!;
    if (c < 0 || c >= COLS.length || c === from.c) return;
    setTasks([...tasks.filter((x) => x.t !== t), { t, c }]); // 옮긴 카드는 새 열의 맨 아래로
    if (viaKey) refocus.current = `${t}-${viaKey}`;
    setMsg(x.moved(t, COLS[c].to));
  };
  const arrow = "grid size-8 place-items-center rounded-lg border border-line text-xs hover:bg-plate aria-disabled:opacity-40";

  return (
    <div className={`${panel} mx-auto max-w-2xl`}>
      <section aria-label={x.board} className="grid gap-2 sm:grid-cols-3">
        {COLS.map((col, ci) => {
          const items = tasks.filter((x) => x.c === ci);
          return (
            <div
              key={col.name}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => drag && move(drag, ci)}
              className={`rounded-xl bg-canvas p-2 ${drag ? "outline-2 outline-line outline-dashed" : ""}`}
            >
              <h3 className="px-1 pb-2 text-sm font-bold">
                {col.name} <span className="font-semibold text-ink-muted">{items.length}</span>
              </h3>
              <ul aria-label={col.name} className="min-h-12 space-y-1.5">
                {items.map(({ t }) => (
                  <li
                    key={t}
                    draggable
                    onDragStart={() => setDrag(t)}
                    onDragEnd={() => setDrag(null)}
                    className={`flex items-center gap-1 rounded-lg border border-line bg-surface p-1.5 pl-2.5 ${drag === t ? "opacity-50" : ""}`}
                  >
                    <span className="min-w-0 flex-1 cursor-grab text-sm font-semibold">{t}</span>
                    {(["prev", "next"] as const).map((dir) => {
                      const to = dir === "prev" ? ci - 1 : ci + 1;
                      const edge = to < 0 || to >= COLS.length;
                      return (
                        <button
                          key={dir}
                          ref={(el) => {
                            refs.current.set(`${t}-${dir}`, el);
                          }}
                          type="button"
                          aria-label={edge ? x.noCol(t, dir === "prev") : x.moveTo(t, COLS[to].to)}
                          aria-disabled={edge || undefined}
                          onClick={() => !edge && move(t, to, dir)}
                          className={arrow}
                        >
                          <span aria-hidden="true">{dir === "prev" ? "◀" : "▶"}</span>
                        </button>
                      );
                    })}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
      <Status>{msg || x.hint}</Status>
    </div>
  );
}
