"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 버튼·실행 묶음(T-05 묶음 1)의 조작 UI. 메뉴가 붙는 것(분할 버튼·스피드 다이얼·컨텍스트 메뉴)은 아래 MenuList를 함께 쓴다.

const danger = "h-10 rounded-xl border border-line bg-surface px-4 text-sm font-semibold text-red-600 hover:border-ink-muted dark:text-red-400";
const menuItem = "h-10 w-full rounded-lg px-3 text-left text-sm font-semibold whitespace-nowrap hover:bg-plate focus:bg-plate focus:outline-none";

const Status = ({ children }: { children: ReactNode }) => (
  <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
    {children}
  </p>
);

/** 바깥을 누르면 닫는다 */
function useOutside(ref: RefObject<HTMLElement | null>, open: boolean, close: () => void) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && close();
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [ref, open, close]);
}

/**
 * WAI-ARIA APG 메뉴: 열리면 첫 항목에 초점, ↑/↓·Home/End 이동, Enter 실행, Esc는 닫고 여는 쪽으로 초점(onClose(true)), Tab은 닫기만.
 */
function MenuList({
  id,
  label,
  items,
  onPick,
  onClose,
  className,
  style,
}: {
  id?: string;
  label: string;
  items: string[];
  onPick: (item: string) => void;
  onClose: (refocus: boolean) => void;
  className: string;
  style?: CSSProperties;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => refs.current[0]?.focus(), []);
  const onKey = (e: KeyboardEvent) => {
    const i = refs.current.findIndex((el) => el === document.activeElement);
    const n = items.length;
    const to = { ArrowDown: (i + 1) % n, ArrowUp: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      refs.current[to]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault(); // 상세 창까지 닫히지 않게
      e.stopPropagation();
      onClose(true);
    } else if (e.key === "Tab") onClose(false);
  };
  return (
    <ul id={id} role="menu" aria-label={label} onKeyDown={onKey} className={className} style={style}>
      {items.map((item, i) => (
        <li key={item} role="none">
          <button
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="menuitem"
            tabIndex={-1}
            onClick={() => onPick(item)}
            className={menuItem}
          >
            {item}
          </button>
        </li>
      ))}
    </ul>
  );
}

const menuBox = "z-10 w-44 rounded-xl border border-line bg-surface p-1 text-ink shadow-xl";

const BUTTON_TEXT = {
  ko: {
    done: "주문했어요",
    title: "주문서",
    busy: "주문하는 중…",
    order: "주문하기",
    cart: "장바구니로",
    cartMsg: "'장바구니로'(보조 버튼)를 눌렀어요",
    coupon: "쿠폰 보기",
    couponMsg: "'쿠폰 보기'(텍스트 버튼)를 눌렀어요",
    cancel: "주문 취소",
    cancelMsg: "'주문 취소'(위험 버튼) — 실제로는 확인 창을 먼저 띄워요",
    note: "주 · 보조 · 텍스트 · 위험 — 중요한 하나만 색을 채워요",
  },
  en: {
    done: "Order placed",
    title: "Checkout",
    busy: "Placing order…",
    order: "Place order",
    cart: "Go to cart",
    cartMsg: "You pressed 'Go to cart' (secondary button)",
    coupon: "View coupons",
    couponMsg: "You pressed 'View coupons' (text button)",
    cancel: "Cancel order",
    cancelMsg: "'Cancel order' (danger button) — in a real app, a confirmation dialog comes first",
    note: "Primary · secondary · text · danger — only the most important one gets a fill",
  },
};

export function Button({ locale = "ko" }: { locale?: Locale }) {
  const x = BUTTON_TEXT[locale];
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => {
      setBusy(false);
      setMsg(x.done);
    }, 1200);
    return () => clearTimeout(t);
  }, [busy, x.done]);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="font-semibold">{x.title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          aria-disabled={busy}
          onClick={() => {
            if (busy) return;
            setMsg("");
            setBusy(true);
          }}
          className={`${primaryBtn} aria-disabled:opacity-60`}
        >
          {busy ? x.busy : x.order}
        </button>
        <button type="button" onClick={() => setMsg(x.cartMsg)} className={secondaryBtn}>
          {x.cart}
        </button>
        <button type="button" onClick={() => setMsg(x.couponMsg)} className="h-10 rounded-xl px-3 text-sm font-semibold text-accent hover:bg-plate">
          {x.coupon}
        </button>
        <button type="button" onClick={() => setMsg(x.cancelMsg)} className={danger}>
          {x.cancel}
        </button>
      </div>
      <p className="mt-2 text-xs text-ink-muted">{x.note}</p>
      <Status>{msg}</Status>
    </div>
  );
}

const ICON_PATHS = ["M4 9v4h8V9M8 2v8M5 5l3-3 3 3", "M4 2h8v12l-4-3-4 3z", "M3 4h10M6 4V2.5h4V4M4.5 4l.7 9h5.6l.7-9"];
const ICON_BUTTON_TEXT = {
  ko: {
    labels: ["공유", "북마크", "삭제"],
    title: "여름 휴가 사진",
    pressed: (label: string) => `'${label}' 아이콘 버튼을 눌렀어요`,
    note: "그림만 있어도 버튼마다 이름(aria-label)이 있어요. 올리거나 초점이 가면 이름표가 보여요.",
  },
  en: {
    labels: ["Share", "Bookmark", "Delete"],
    title: "Summer vacation photos",
    pressed: (label: string) => `You pressed the '${label}' icon button`,
    note: "Even with only an icon, each button has a name (aria-label). Hover or focus to see its label.",
  },
};

export function IconButton({ locale = "ko" }: { locale?: Locale }) {
  const x = ICON_BUTTON_TEXT[locale];
  const ICONS = x.labels.map((label, i) => ({ label, d: ICON_PATHS[i] }));
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-semibold">{x.title}</span>
        <div className="flex gap-1">
          {ICONS.map((ic) => (
            <span key={ic.label} className="group relative">
              <button
                type="button"
                aria-label={ic.label}
                onClick={() => setMsg(x.pressed(ic.label))}
                className="grid size-11 place-items-center rounded-full hover:bg-plate"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d={ic.d} />
                </svg>
              </button>
              {/* 눈에 보이는 이름표. 이름은 aria-label이 이미 알리므로 화면 낭독기에는 숨긴다 */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-full left-1/2 mt-1 hidden -translate-x-1/2 rounded-lg bg-ink px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-canvas group-focus-within:block group-hover:block"
              >
                {ic.label}
              </span>
            </span>
          ))}
        </div>
      </div>
      <p className="mt-6 text-xs text-ink-muted">{x.note}</p>
      <Status>{msg}</Status>
    </div>
  );
}

const SPLIT_TEXT = {
  ko: {
    title: "새 메일",
    meta: "받는 사람: 팀 전체 · 제목: 주간 회의",
    send: "보내기",
    sent: "바로 보냈어요",
    options: "보내기 옵션",
    items: ["예약 보내기", "임시 저장"],
    picked: (item: string) => `'${item}'을(를) 골랐어요`,
  },
  en: {
    title: "New email",
    meta: "To: Whole team · Subject: Weekly meeting",
    send: "Send",
    sent: "Sent right away",
    options: "Send options",
    items: ["Schedule send", "Save draft"],
    picked: (item: string) => `You chose '${item}'`,
  },
};

export function SplitButton({ locale = "ko" }: { locale?: Locale }) {
  const x = SPLIT_TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const wrap = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLButtonElement>(null);
  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) caret.current?.focus();
  };
  useOutside(wrap, open, () => setOpen(false));

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="font-semibold">{x.title}</p>
      <p className="mt-1 text-sm text-ink-muted">{x.meta}</p>
      <div ref={wrap} role="group" aria-label={x.send} className="relative mt-4 inline-flex">
        <button type="button" onClick={() => setMsg(x.sent)} className="h-10 rounded-l-xl bg-accent px-4 text-sm font-semibold text-accent-ink">
          {x.send}
        </button>
        <button
          ref={caret}
          type="button"
          aria-label={x.options}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? `${id}-menu` : undefined}
          onClick={() => setOpen(!open)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowDown") return;
            e.preventDefault();
            setOpen(true);
          }}
          className="grid h-10 w-10 place-items-center rounded-r-xl border-l border-accent-ink/40 bg-accent text-accent-ink"
        >
          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
            <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </svg>
        </button>
        {open && (
          <MenuList
            id={`${id}-menu`}
            label={x.options}
            items={x.items}
            onPick={(item) => {
              setMsg(x.picked(item));
              close(true);
            }}
            onClose={close}
            className={`absolute top-full left-0 mt-1 ${menuBox}`}
          />
        )}
      </div>
      <Status>{msg}</Status>
    </div>
  );
}

export function LinkDemo({ locale = "ko" }: { locale?: Locale }) {
  const [big, setBig] = useState(false);
  const link = (
    <Link href={localePath(locale, "/components/button")} className="font-semibold text-accent underline underline-offset-4">
      {locale === "en" ? "See the Button entry" : "버튼 항목 보기"}
    </Link>
  );
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className={big ? "text-lg leading-8" : "text-sm leading-6"}>
        {locale === "en" ? (
          <>
            A link <b>takes you</b> to another address — {link}. A button <b>does something</b> on this screen — the button at the bottom right
            only changes the size of this text.
          </>
        ) : (
          <>
            링크는 다른 주소로 <b>이동</b>해요 — {link}
            . 버튼은 이 화면에서 <b>일</b>을 해요 — 오른쪽 아래 버튼은 이 글의 크기만 바꿔요.
          </>
        )}
      </p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="text-xs text-ink-muted">{locale === "en" ? "⌘/Ctrl+click opens a link in a new tab" : "링크는 ⌘/Ctrl+클릭으로 새 탭에 열려요"}</span>
        <button type="button" aria-pressed={big} onClick={() => setBig(!big)} className={secondaryBtn}>
          {locale === "en" ? "Larger text" : "글자 크게"}
        </button>
      </div>
    </div>
  );
}

const INVITE = "https://moa.example/invite/7F3K";

const COPY_TEXT = {
  ko: {
    label: "초대 링크",
    copied: "복사됨 ✓",
    copy: "링크 복사",
    done: "초대 링크를 복사했어요",
    fail: "복사하지 못했어요. 링크를 골라 두었으니 ⌘C(Ctrl+C)로 복사해 주세요",
  },
  en: {
    label: "Invite link",
    copied: "Copied ✓",
    copy: "Copy link",
    done: "Invite link copied",
    fail: "Couldn't copy. The link is selected, so press ⌘C (Ctrl+C) to copy it",
  },
};

export function CopyButton({ locale = "ko" }: { locale?: Locale }) {
  const x = COPY_TEXT[locale];
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  useEffect(() => {
    if (state !== "done") return;
    const t = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(INVITE);
      setState("done");
    } catch {
      input.current?.select(); // 권한이 없으면 직접 복사하게 골라 둔다
      setState("fail");
    }
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={`${id}-url`} className="text-sm font-semibold">
        {x.label}
      </label>
      <div className="mt-2 flex gap-2">
        <input
          ref={input}
          id={`${id}-url`}
          readOnly
          value={INVITE}
          className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm"
        />
        <button type="button" onClick={copy} className={`${state === "done" ? secondaryBtn : primaryBtn} w-28 shrink-0`}>
          {state === "done" ? x.copied : x.copy}
        </button>
      </div>
      <Status>
        {state === "done" && x.done}
        {state === "fail" && x.fail}
      </Status>
    </div>
  );
}

const SPEED_DIAL_TEXT = {
  ko: {
    title: "메모",
    hint: "오른쪽 아래 + 를 눌러 보세요",
    create: "새로 만들기",
    items: ["글 메모", "사진 메모", "음성 메모"],
    made: (item: string) => `'${item}'을(를) 새로 만들어요`,
  },
  en: {
    title: "Notes",
    hint: "Press + at the bottom right",
    create: "Create",
    items: ["Note", "Photo", "Voice"],
    made: (item: string) => `Creating a new '${item}'`,
  },
};

export function SpeedDial({ locale = "ko" }: { locale?: Locale }) {
  const x = SPEED_DIAL_TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const wrap = useRef<HTMLDivElement>(null);
  const fab = useRef<HTMLButtonElement>(null);
  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) fab.current?.focus();
  };
  useOutside(wrap, open, () => setOpen(false));

  return (
    <div className={`${panel} relative mx-auto h-72 max-w-md overflow-hidden`}>
      <p className="font-semibold">{x.title}</p>
      <p role="status" className="mt-1 text-sm text-ink-muted">
        {msg || x.hint}
      </p>
      <div ref={wrap} className="absolute right-4 bottom-4 flex flex-col items-end gap-3">
        {open && (
          <MenuList
            id={`${id}-menu`}
            label={x.create}
            items={x.items}
            onPick={(item) => {
              setMsg(x.made(item));
              close(true);
            }}
            onClose={close}
            className="flex flex-col items-end gap-2 [&_button]:rounded-full [&_button]:border [&_button]:border-line [&_button]:bg-surface [&_button]:shadow-md"
          />
        )}
        <button
          ref={fab}
          type="button"
          aria-label={x.create}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? `${id}-menu` : undefined}
          onClick={() => setOpen(!open)}
          className="grid size-14 place-items-center rounded-2xl bg-accent text-accent-ink shadow-lg"
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 16 16"
            className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-45" : ""}`}
          >
            <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

const SWIPE_TEXT = {
  ko: {
    mails: ["주간 회의 안내", "택배 도착 알림", "영수증 보내 드려요"],
    list: "받은 메일",
    del: "삭제",
    delLabel: (m: string) => `${m} 삭제`,
    actions: (m: string) => `${m} 동작 보기`,
    empty: "메일 없음",
    removed: (m: string) => `'${m}'을(를) 지웠어요`,
    hint: "줄을 왼쪽으로 밀거나 ⋯ 를 눌러 보세요",
    undo: "실행 취소",
  },
  en: {
    mails: ["Weekly meeting reminder", "Your package has arrived", "Here's your receipt"],
    list: "Inbox",
    del: "Delete",
    delLabel: (m: string) => `Delete ${m}`,
    actions: (m: string) => `Show actions for ${m}`,
    empty: "No mail",
    removed: (m: string) => `Deleted '${m}'`,
    hint: "Swipe a row to the left or press ⋯",
    undo: "Undo",
  },
};
const OPEN_AT = -88; // 열린 줄이 밀려 있는 거리(삭제 버튼 폭)

export function SwipeActions({ locale = "ko" }: { locale?: Locale }) {
  const t = SWIPE_TEXT[locale];
  const MAILS = t.mails;
  const [mails, setMails] = useState(MAILS);
  const [openRow, setOpenRow] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ mail: string; x: number } | null>(null);
  const [removed, setRemoved] = useState<string | null>(null);
  const start = useRef({ x: 0, base: 0 });
  const del = useRef<Record<string, HTMLButtonElement | null>>({});
  const toggles = useRef<Record<string, HTMLButtonElement | null>>({});
  const undo = useRef<HTMLButtonElement>(null);

  const end = (mail: string) => {
    if (drag?.mail === mail) setOpenRow(drag.x < OPEN_AT / 2 ? mail : null);
    setDrag(null);
  };
  const remove = (mail: string) => {
    setMails((m) => m.filter((x) => x !== mail));
    setOpenRow(null);
    setRemoved(mail);
    requestAnimationFrame(() => undo.current?.focus());
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <ul aria-label={t.list} className="divide-y divide-line">
        {mails.map((m) => {
          const open = openRow === m;
          const x = drag?.mail === m ? drag.x : open ? OPEN_AT : 0;
          return (
            <li key={m} className="relative overflow-hidden">
              <button
                ref={(el) => {
                  del.current[m] = el;
                }}
                type="button"
                aria-label={t.delLabel(m)}
                inert={!open}
                onClick={() => remove(m)}
                className="absolute inset-y-0 right-0 w-[88px] bg-red-600 text-sm font-semibold text-white"
              >
                {t.del}
              </button>
              <div
                onPointerDown={(e) => {
                  if ((e.target as Element).closest("button")) return; // ⋯ 버튼은 그냥 누르게
                  start.current = { x: e.clientX, base: open ? OPEN_AT : 0 };
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDrag({ mail: m, x: start.current.base });
                }}
                onPointerMove={(e) => {
                  if (drag?.mail !== m) return;
                  const dx = e.clientX - start.current.x;
                  setDrag({ mail: m, x: Math.max(OPEN_AT, Math.min(0, start.current.base + dx)) });
                }}
                onPointerUp={() => end(m)}
                onPointerCancel={() => end(m)}
                style={{ translate: `${x}px 0` }}
                className={`relative flex h-14 touch-pan-y items-center justify-between gap-2 bg-surface select-none ${drag?.mail === m ? "" : "transition-[translate] duration-200 ease-out motion-reduce:transition-none"}`}
              >
                <span className="truncate font-semibold">{m}</span>
                {/* 밀 수 없는 사용자를 위한 같은 동작(WCAG 2.5.1·2.5.7) */}
                <button
                  ref={(el) => {
                    toggles.current[m] = el;
                  }}
                  type="button"
                  aria-label={t.actions(m)}
                  aria-expanded={open}
                  onClick={() => {
                    setOpenRow(open ? null : m);
                    if (!open) requestAnimationFrame(() => del.current[m]?.focus());
                  }}
                  className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-plate"
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16">
                    <circle cx="3" cy="8" r="1.5" fill="currentColor" />
                    <circle cx="8" cy="8" r="1.5" fill="currentColor" />
                    <circle cx="13" cy="8" r="1.5" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </li>
          );
        })}
        {mails.length === 0 && <li className="py-3 text-ink-muted">{t.empty}</li>}
      </ul>
      <div className="mt-3 flex min-h-10 items-center justify-between gap-3">
        <p role="status" className="text-sm text-ink-muted">
          {removed ? t.removed(removed) : t.hint}
        </p>
        {removed && (
          <button
            ref={undo}
            type="button"
            onClick={() => {
              setMails(MAILS.filter((x) => x === removed || mails.includes(x)));
              setRemoved(null);
              requestAnimationFrame(() => toggles.current[removed]?.focus());
            }}
            className={secondaryBtn}
          >
            {t.undo}
          </button>
        )}
      </div>
    </div>
  );
}

const TOOLS = [
  { key: "bold", group: "style", d: "M5 3h4a2.5 2.5 0 0 1 0 5H5zM5 8h4.5a2.5 2.5 0 0 1 0 5H5z" },
  { key: "italic", group: "style", d: "M7 3h5M4 13h5M9.5 3l-3 10" },
  { key: "left", group: "align", d: "M2 4h12M2 8h8M2 12h10" },
  { key: "center", group: "align", d: "M2 4h12M4 8h8M3 12h10" },
  { key: "link", group: "insert", d: "M7 9l2-2M6 5l1-1a2.5 2.5 0 0 1 3.5 3.5l-1 1M10 11l-1 1A2.5 2.5 0 0 1 5.5 8.5l1-1" },
] as const;

const TOOLBAR_TEXT = {
  ko: {
    labels: { bold: "굵게", italic: "기울임", left: "왼쪽 정렬", center: "가운데 정렬", link: "링크 넣기" },
    linkPressed: "'링크 넣기'를 눌렀어요",
    name: "글 서식",
    sample: "오늘 회의에서 정한 일을 적어 둡니다.",
    hint: "Tab 한 번에 막대로 들어가 ←/→로 도구를 옮겨요",
  },
  en: {
    labels: { bold: "Bold", italic: "Italic", left: "Align left", center: "Align center", link: "Insert link" },
    linkPressed: "You pressed 'Insert link'",
    name: "Text formatting",
    sample: "Writing down what we decided in today's meeting.",
    hint: "One Tab takes you into the bar; use ←/→ to move between tools",
  },
};

/** APG 툴바: Tab은 막대에 한 번만 멈추고(로빙 tabindex), ←/→·Home/End로 도구 사이를 옮긴다. */
export function Toolbar({ locale = "ko" }: { locale?: Locale }) {
  const x = TOOLBAR_TEXT[locale];
  const [current, setCurrent] = useState(0);
  const [on, setOn] = useState({ bold: false, italic: false });
  const [align, setAlign] = useState<"left" | "center">("left");
  const [msg, setMsg] = useState("");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const n = TOOLS.length;
    const to = { ArrowRight: (current + 1) % n, ArrowLeft: (current - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setCurrent(to);
    refs.current[to]?.focus();
  };
  const press = (t: (typeof TOOLS)[number]) => {
    if (t.key === "bold" || t.key === "italic") setOn({ ...on, [t.key]: !on[t.key] });
    else if (t.key === "left" || t.key === "center") setAlign(t.key);
    else setMsg(x.linkPressed);
  };
  const pressed = (t: (typeof TOOLS)[number]) =>
    t.key === "bold" || t.key === "italic" ? on[t.key] : t.key === "link" ? undefined : align === t.key;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div role="toolbar" aria-label={x.name} onKeyDown={onKey} className="flex items-center gap-1 rounded-xl border border-line p-1">
        {TOOLS.map((t, i) => (
          <span key={t.key} className="contents">
            {i > 0 && TOOLS[i - 1].group !== t.group && <span role="separator" aria-orientation="vertical" className="mx-1 h-6 w-px bg-line" />}
            <button
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              aria-label={x.labels[t.key]}
              aria-pressed={pressed(t)}
              tabIndex={i === current ? 0 : -1}
              onFocus={() => setCurrent(i)}
              onClick={() => press(t)}
              className="grid size-10 place-items-center rounded-lg hover:bg-plate aria-pressed:bg-accent-soft aria-pressed:text-accent"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={t.d} />
              </svg>
            </button>
          </span>
        ))}
      </div>
      <p
        className={`mt-3 rounded-xl bg-plate p-3 text-sm ${on.bold ? "font-bold" : ""} ${on.italic ? "italic" : ""} ${align === "center" ? "text-center" : ""}`}
      >
        {x.sample}
      </p>
      <Status>{msg || x.hint}</Status>
    </div>
  );
}

const CONTEXT_TEXT = {
  ko: {
    files: ["회의록.txt", "예산표.xlsx", "로고.png"],
    list: "파일",
    picked: (f: string) => `'${f}'을(를) 골랐어요 — 오른쪽 클릭해 보세요`,
    hint: "오른쪽 클릭(휴대폰은 길게 누르기), 키보드는 Shift+F10",
    menu: (f: string) => `${f} 메뉴`,
    items: ["이름 바꾸기", "복사", "삭제"],
    ran: (f: string, item: string) => `'${f}' — '${item}'을(를) 실행했어요`,
  },
  en: {
    files: ["meeting-notes.txt", "budget.xlsx", "logo.png"],
    list: "Files",
    picked: (f: string) => `Selected '${f}' — try right-clicking`,
    hint: "Right-click (long-press on phones), or Shift+F10 on a keyboard",
    menu: (f: string) => `${f} menu`,
    items: ["Rename", "Copy", "Delete"],
    ran: (f: string, item: string) => `'${f}' — ran '${item}'`,
  },
};

export function ContextMenu({ locale = "ko" }: { locale?: Locale }) {
  const x = CONTEXT_TEXT[locale];
  const FILES = x.files;
  const id = useId();
  const [menu, setMenu] = useState<{ file: string; x: number; y: number } | null>(null);
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const menuWrap = useRef<HTMLDivElement>(null);
  const rows = useRef<Record<string, HTMLButtonElement | null>>({});
  useOutside(menuWrap, !!menu, () => setMenu(null));

  const openAt = (file: string, clientX: number, clientY: number) => {
    const r = box.current!.getBoundingClientRect();
    // 판 밖으로 나가지 않게 안쪽으로 접는다
    setMenu({ file, x: Math.max(0, Math.min(clientX - r.left, r.width - 184)), y: Math.max(0, Math.min(clientY - r.top, r.height - 140)) });
  };
  const close = (refocus: boolean) => {
    const file = menu?.file;
    setMenu(null);
    if (refocus && file) rows.current[file]?.focus();
  };

  return (
    <div ref={box} className={`${panel} relative mx-auto max-w-md`}>
      <ul aria-label={x.list} className="divide-y divide-line">
        {FILES.map((f) => (
          <li key={f}>
            <button
              ref={(el) => {
                rows.current[f] = el;
              }}
              type="button"
              aria-describedby={`${id}-hint`}
              onContextMenu={(e) => {
                e.preventDefault();
                openAt(f, e.clientX, e.clientY);
              }}
              onKeyDown={(e) => {
                if (e.key !== "ContextMenu" && !(e.key === "F10" && e.shiftKey)) return;
                e.preventDefault();
                const r = e.currentTarget.getBoundingClientRect();
                openAt(f, r.left + 24, r.bottom);
              }}
              onClick={() => setMsg(x.picked(f))}
              className="flex h-12 w-full items-center px-2 text-left font-semibold hover:bg-plate"
            >
              {f}
            </button>
          </li>
        ))}
      </ul>
      <p id={`${id}-hint`} className="mt-2 text-xs text-ink-muted">
        {x.hint}
      </p>
      {menu && (
        <div ref={menuWrap} className="absolute" style={{ left: menu.x, top: menu.y }}>
          <MenuList
            label={x.menu(menu.file)}
            items={x.items}
            onPick={(item) => {
              setMsg(x.ran(menu.file, item));
              close(true);
            }}
            onClose={close}
            className={menuBox}
          />
        </div>
      )}
      <Status>{msg}</Status>
    </div>
  );
}
