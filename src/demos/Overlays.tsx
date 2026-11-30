"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, secondaryBtn } from "./ui";

// 겹침 창 묶음(T-05 묶음 1)의 조작 UI: 커맨드 팔레트·라이트박스·사이드 시트·호버 카드

const PALETTE_TEXT = {
  ko: {
    commands: [
      { name: "새 메모 만들기", key: "N" },
      { name: "어두운 모드로 바꾸기", key: "D" },
      { name: "설정 열기", key: "," },
      { name: "메모 내보내기", key: "E" },
      { name: "도움말 보기", key: "?" },
    ],
    ran: (name: string) => `'${name}'을(를) 실행했어요`,
    search: "명령 검색",
    inputLabel: "명령 이름",
    placeholder: "명령을 입력하세요",
    listLabel: "명령",
    count: (n: number) => `명령 ${n}개 · ↑/↓로 옮기고 Enter로 실행`,
    none: "맞는 명령이 없어요",
  },
  en: {
    commands: [
      { name: "Create new note", key: "N" },
      { name: "Switch to dark mode", key: "D" },
      { name: "Open settings", key: "," },
      { name: "Export notes", key: "E" },
      { name: "View help", key: "?" },
    ],
    ran: (name: string) => `Ran '${name}'`,
    search: "Search commands",
    inputLabel: "Command name",
    placeholder: "Type a command",
    listLabel: "Commands",
    count: (n: number) => `${n} ${n === 1 ? "command" : "commands"} · ↑/↓ to move, Enter to run`,
    none: "No matching commands",
  },
};

/** 모달(<dialog>) 안의 APG 콤보박스: 초점은 입력칸에 두고 aria-activedescendant로 지금 항목을 알린다. */
export function CommandPalette({ locale = "ko" }: { locale?: Locale }) {
  const x = PALETTE_TEXT[locale];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [msg, setMsg] = useState("");
  const list = x.commands.filter((c) => c.name.toLowerCase().includes(q.trim().toLowerCase()));

  const open = () => {
    setQ("");
    setActive(0);
    dialog.current?.showModal();
  };
  // ⌘K / Ctrl+K — 이 조작 UI가 화면에 있을 때만
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !dialog.current?.open) {
        e.preventDefault();
        setQ("");
        setActive(0);
        dialog.current?.showModal();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  const run = (name: string) => {
    setMsg(x.ran(name));
    dialog.current?.close();
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" aria-haspopup="dialog" aria-keyshortcuts="Meta+K Control+K" onClick={open} className={`${secondaryBtn} inline-flex w-full items-center justify-between`}>
        {x.search}
        <kbd className="rounded-md border border-line px-1.5 text-xs text-ink-muted">⌘K / Ctrl+K</kbd>
      </button>
      <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
        {msg}
      </p>
      <dialog
        ref={dialog}
        aria-label={x.search}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="mx-auto mt-[12vh] w-[min(480px,calc(100vw-32px))] rounded-2xl border border-line bg-surface p-2 text-ink shadow-2xl backdrop:bg-black/45"
      >
        <input
          ref={input}
          role="combobox"
          aria-expanded="true"
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={list[active] ? `${id}-${active}` : undefined}
          aria-label={x.inputLabel}
          placeholder={x.placeholder}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            const n = list.length;
            if (!n) return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setActive((active + (e.key === "ArrowDown" ? 1 : n - 1)) % n);
            } else if (e.key === "Enter") {
              e.preventDefault();
              run(list[active].name);
            }
          }}
          className="h-12 w-full rounded-xl bg-plate px-3 text-base outline-none focus-visible:outline-2 focus-visible:outline-accent"
        />
        <ul id={`${id}-list`} role="listbox" aria-label={x.listLabel} className="mt-2 max-h-64 overflow-auto">
          {list.map((c, i) => (
            <li
              key={c.name}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === active}
              onClick={() => run(c.name)}
              onMouseMove={() => setActive(i)}
              className="flex h-11 cursor-pointer items-center justify-between rounded-lg px-3 text-sm font-semibold aria-selected:bg-accent-soft aria-selected:text-accent"
            >
              {c.name}
              <kbd className="text-xs text-ink-muted">⌘{c.key}</kbd>
            </li>
          ))}
        </ul>
        <p role="status" className="px-3 py-2 text-xs text-ink-muted">
          {list.length ? x.count(list.length) : x.none}
        </p>
      </dialog>
    </div>
  );
}

const PHOTO_BG = [
  "linear-gradient(160deg,#ffb36b,#e0547a 55%,#3b3f8f)",
  "linear-gradient(170deg,#dfe9f5,#8fb1d6 50%,#3d5a80)",
  "linear-gradient(160deg,#c9e7a8,#5a9e5c 55%,#24452b)",
  "linear-gradient(170deg,#2b2d5c,#6a3d8f 50%,#f2a65a)",
];
const LIGHTBOX_TEXT = {
  ko: {
    alts: ["바다 위로 지는 해", "눈 덮인 산봉우리", "초록 숲길", "밤의 도시 불빛"],
    count: (n: number) => `여행 사진 ${n}장`,
    enlarge: (alt: string) => `${alt} 크게 보기`,
    prev: "← 이전",
    next: "다음 →",
    close: "닫기",
  },
  en: {
    alts: ["Sunset over the sea", "Snow-capped peak", "Green forest trail", "City lights at night"],
    count: (n: number) => `${n} travel photos`,
    enlarge: (alt: string) => `View larger: ${alt}`,
    prev: "← Previous",
    next: "Next →",
    close: "Close",
  },
};

export function Lightbox({ locale = "ko" }: { locale?: Locale }) {
  const x = LIGHTBOX_TEXT[locale];
  const PHOTOS = x.alts.map((alt, i) => ({ alt, bg: PHOTO_BG[i] }));
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState(0);
  const n = PHOTOS.length;
  const go = (d: number) => setAt((i) => (i + d + n) % n);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="font-semibold">{x.count(n)}</p>
      <ul className="mt-3 grid grid-cols-4 gap-2">
        {PHOTOS.map((p, i) => (
          <li key={p.alt}>
            <button
              type="button"
              aria-label={x.enlarge(p.alt)}
              aria-haspopup="dialog"
              onClick={() => {
                setAt(i);
                dialog.current?.showModal();
              }}
              className="block aspect-square w-full rounded-lg"
              style={{ background: p.bg }}
            />
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-cap`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          go(e.key === "ArrowRight" ? 1 : -1);
        }}
        className="m-auto w-[min(560px,calc(100vw-32px))] bg-transparent p-0 text-white backdrop:bg-black/85"
      >
        <div role="img" aria-label={PHOTOS[at].alt} className="aspect-[4/3] w-full rounded-xl" style={{ background: PHOTOS[at].bg }} />
        <div className="mt-3 flex items-center justify-between gap-2">
          <button type="button" onClick={() => go(-1)} className="h-10 rounded-xl bg-white/15 px-4 text-sm font-semibold">
            {x.prev}
          </button>
          <p id={`${id}-cap`} aria-live="polite" className="text-sm font-semibold">
            {PHOTOS[at].alt} · {at + 1} / {n}
          </p>
          <button type="button" onClick={() => go(1)} className="h-10 rounded-xl bg-white/15 px-4 text-sm font-semibold">
            {x.next}
          </button>
        </div>
        <form method="dialog" className="mt-2 text-center">
          <button className="h-10 rounded-xl bg-white px-5 text-sm font-semibold text-black">{x.close}</button>
        </form>
      </dialog>
    </div>
  );
}

const SIDE_SHEET_TEXT = {
  ko: {
    orders: [
      { no: "1024", item: "원두 1kg", addr: "서울 마포구", state: "배송 중" },
      { no: "1023", item: "텀블러", addr: "부산 해운대구", state: "배송 완료" },
      { no: "1022", item: "드립 필터 100매", addr: "대전 유성구", state: "준비 중" },
    ],
    list: "주문 목록",
    order: (no: string) => `주문 #${no}`,
    close: "닫기",
    item: "상품",
    addr: "받는 곳",
    state: "상태",
    note: "뒤의 목록은 그대로 있어요. 닫으면 누른 줄로 돌아가요.",
  },
  en: {
    orders: [
      { no: "1024", item: "Coffee beans 1 kg", addr: "Brooklyn, NY", state: "Shipping" },
      { no: "1023", item: "Tumbler", addr: "Austin, TX", state: "Delivered" },
      { no: "1022", item: "Drip filters (100)", addr: "Portland, OR", state: "Preparing" },
    ],
    list: "Orders",
    order: (no: string) => `Order #${no}`,
    close: "Close",
    item: "Item",
    addr: "Ship to",
    state: "Status",
    note: "The list behind stays put. Closing returns you to the row you clicked.",
  },
};

export function SideSheet({ locale = "ko" }: { locale?: Locale }) {
  const x = SIDE_SHEET_TEXT[locale];
  const ORDERS = x.orders;
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [order, setOrder] = useState(ORDERS[0]);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="font-semibold">{x.list}</p>
      <ul className="mt-2 divide-y divide-line">
        {ORDERS.map((o) => (
          <li key={o.no}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setOrder(o);
                dialog.current?.showModal();
              }}
              className="flex h-12 w-full items-center justify-between px-2 text-left hover:bg-plate"
            >
              <span className="font-semibold">#{o.no} {o.item}</span>
              <span className="text-sm text-ink-muted">{o.state}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-t`}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="ms-auto me-0 my-0 h-full max-h-none w-[min(400px,100vw)] bg-surface p-5 text-ink transition-[translate] duration-300 ease-out backdrop:bg-black/45 starting:translate-x-full motion-reduce:transition-none"
      >
        <div className="flex items-center justify-between">
          <h4 id={`${id}-t`} className="text-lg font-bold">
            {x.order(order.no)}
          </h4>
          <form method="dialog">
            <button className={secondaryBtn}>{x.close}</button>
          </form>
        </div>
        <dl className="mt-4 grid grid-cols-[5rem_1fr] gap-y-3 text-sm">
          <dt className="text-ink-muted">{x.item}</dt>
          <dd className="font-semibold">{order.item}</dd>
          <dt className="text-ink-muted">{x.addr}</dt>
          <dd className="font-semibold">{order.addr}</dd>
          <dt className="text-ink-muted">{x.state}</dt>
          <dd className="font-semibold">{order.state}</dd>
        </dl>
        <p className="mt-6 text-sm text-ink-muted">{x.note}</p>
      </dialog>
    </div>
  );
}

const OPEN_DELAY = 500;
const CLOSE_DELAY = 300;

const HOVER_CARD_TEXT = {
  ko: {
    moving: "지민 님 프로필로 이동해요 (체험이라 이동하지 않아요)",
    mention: "@지민",
    initial: "지",
    name: "지민",
    meta: "디자인 팀 · 팔로워 128",
    bio: "화면 구성과 글꼴을 맡고 있어요.",
    profile: "프로필 보기",
    commented: "님이 댓글을 남겼어요",
    quote: "버튼 색이 더 진하면 좋겠어요.",
    hint: "이름에 마우스를 올리거나 Tab으로 초점을 옮겨 보세요",
  },
  en: {
    moving: "Going to Hana Kim's profile (it's a demo, so nothing happens)",
    mention: "@Hana",
    initial: "H",
    name: "Hana Kim",
    meta: "Design team · 128 followers",
    bio: "Works on layout and typography.",
    profile: "View profile",
    commented: "left a comment",
    quote: "I'd like the button color a bit darker.",
    hint: "Hover over the name or move focus to it with Tab",
  },
};

/** 올리거나 초점이 가면 잠시 뒤 뜨고, 카드 위로 옮겨도 유지, Esc로 닫힘(WCAG 1.4.13). */
export function HoverCard({ locale = "ko" }: { locale?: Locale }) {
  const x = HOVER_CARD_TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const later = (v: boolean) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(v), v ? OPEN_DELAY : CLOSE_DELAY);
  };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault(); // 상세 창까지 닫히지 않게
      e.stopPropagation();
      setOpen(false);
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open]);
  const go = (e: MouseEvent) => {
    e.preventDefault(); // 체험이라 실제로 이동하지 않는다
    setMsg(x.moving);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm leading-6">
        <span
          className="relative inline-block"
          onMouseEnter={() => later(true)}
          onMouseLeave={() => later(false)}
          onFocus={() => later(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && later(false)}
        >
          <a href="#profile-jimin" onClick={go} aria-describedby={open ? `${id}-card` : undefined} className="font-semibold text-accent underline underline-offset-4">
            {x.mention}
          </a>
          {open && (
            <span id={`${id}-card`} className="absolute top-full left-0 z-10 block w-64 pt-2">
              <span className="block rounded-xl border border-line bg-surface p-4 text-ink shadow-xl">
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-accent-soft font-bold text-accent">
                    {x.initial}
                  </span>
                  <span>
                    <span className="block font-bold">{x.name}</span>
                    <span className="block text-xs text-ink-muted">{x.meta}</span>
                  </span>
                </span>
                <span className="mt-2 block text-sm">{x.bio}</span>
                <a href="#profile-jimin" onClick={go} className="mt-2 inline-block text-sm font-semibold text-accent underline underline-offset-4">
                  {x.profile}
                </a>
              </span>
            </span>
          )}
        </span>{" "}
        {x.commented}: &ldquo;{x.quote}&rdquo;
      </p>
      <p role="status" className="mt-28 min-h-5 text-sm text-ink-muted">
        {msg || x.hint}
      </p>
    </div>
  );
}
