"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 탐색 묶음(T-05 묶음 3)의 조작 UI. 페이지를 실제로 옮기지 않고 체험 영역 안의 작은 모형에서만 움직인다.

const Status = ({ children }: { children: ReactNode }) => (
  <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
    {children}
  </p>
);

/** 상세 창 안에서 Esc가 창까지 닫지 않게 */
const stop = (e: KeyboardEvent) => {
  e.preventDefault();
  e.stopPropagation();
};

const iconBtn = "grid size-9 place-items-center rounded-lg text-lg hover:bg-plate";

const MESSAGES = ["김하나", "박두리", "이세찬"];

const NAVBAR_TEXT = {
  ko: {
    messages: MESSAGES,
    back: "뒤로",
    share: "공유",
    shared: (m: string) => `'${m}' 대화를 공유했어요 (체험)`,
    title: "메시지",
    search: "검색",
    searchOff: "검색은 체험에서 빠졌어요",
    q: "내일 회의 몇 시예요?",
    a: "오전 10시요!",
    list: "대화 목록",
    opened: "위 줄이 '뒤로 · 이 화면 제목 · 동작'으로 바뀌었어요",
    idle: "대화를 눌러 들어가 보세요",
  },
  en: {
    messages: ["Hana Kim", "Duri Park", "Sechan Lee"],
    back: "Back",
    share: "Share",
    shared: (m: string) => `Shared the chat with ${m} (demo)`,
    title: "Messages",
    search: "Search",
    searchOff: "Search isn’t part of this demo",
    q: "What time is the meeting tomorrow?",
    a: "10 a.m.!",
    list: "Conversations",
    opened: "The top bar changed to ‘Back · screen title · action’",
    idle: "Tap a conversation to open it",
  },
};

/** 내비게이션 바: 화면이 바뀌면 같은 자리의 제목·뒤로 가기·동작이 바뀐다. 뒤로 가면 누른 줄로 초점. */
export function NavigationBar({ locale = "ko" }: { locale?: Locale }) {
  const x = NAVBAR_TEXT[locale];
  const [open, setOpen] = useState<string | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const items = useRef<Record<string, HTMLButtonElement | null>>({});
  const last = useRef<string | null>(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (open) title.current?.focus();
    else if (last.current) items.current[last.current]?.focus();
  }, [open]);

  return (
    <div className={`${panel} mx-auto max-w-xs`}>
      <div className="overflow-hidden rounded-2xl border border-line">
        <header className="flex h-14 items-center gap-1 border-b border-line bg-surface px-2">
          {open ? (
            <>
              <button type="button" aria-label={x.back} onClick={() => setOpen(null)} className={iconBtn}>
                <span aria-hidden="true">‹</span>
              </button>
              <h4 ref={title} tabIndex={-1} className="min-w-0 flex-1 truncate text-center font-bold outline-none">
                {open}
              </h4>
              <button type="button" aria-label={x.share} onClick={() => setMsg(x.shared(open))} className={iconBtn}>
                <span aria-hidden="true">⤴</span>
              </button>
            </>
          ) : (
            <>
              <h4 className="flex-1 px-2 text-xl font-bold">{x.title}</h4>
              <button type="button" aria-label={x.search} onClick={() => setMsg(x.searchOff)} className={iconBtn}>
                <span aria-hidden="true">⌕</span>
              </button>
            </>
          )}
        </header>
        <div className="h-44 bg-surface">
          {open ? (
            <div className="space-y-2 p-3 text-sm">
              <p className="w-3/4 rounded-xl bg-plate px-3 py-2">{x.q}</p>
              <p className="ml-auto w-2/3 rounded-xl bg-accent-soft px-3 py-2">{x.a}</p>
            </div>
          ) : (
            <ul aria-label={x.list} className="divide-y divide-line">
              {x.messages.map((m) => (
                <li key={m}>
                  <button
                    ref={(el) => {
                      items.current[m] = el;
                    }}
                    type="button"
                    onClick={() => {
                      last.current = m;
                      setMsg("");
                      setOpen(m);
                    }}
                    className="flex h-14 w-full items-center gap-3 px-3 text-left hover:bg-plate"
                  >
                    <span aria-hidden="true" className="size-8 rounded-full bg-accent-soft" />
                    <span className="font-semibold">{m}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <Status>{msg || (open ? x.opened : x.idle)}</Status>
    </div>
  );
}

const MEGA_TEXT = {
  ko: {
    groups: [
      { title: "가전", links: ["냉장고", "세탁기", "TV"] },
      { title: "가구", links: ["소파", "책상", "의자"] },
      { title: "생활", links: ["수납", "조명", "침구"] },
    ],
    home: "홈",
    nav: "예시 주 메뉴",
    category: "카테고리 ",
    events: "이벤트",
    hint: "'카테고리'를 누르거나 마우스를 0.5초 올려 두면 펼쳐져요",
    moved: (p: string) => `'${p}' 페이지로 옮겼어요 (체험)`,
  },
  en: {
    groups: [
      { title: "Electronics", links: ["Fridges", "Washers", "TVs"] },
      { title: "Furniture", links: ["Sofas", "Desks", "Chairs"] },
      { title: "Living", links: ["Storage", "Lighting", "Bedding"] },
    ],
    home: "Home",
    nav: "Sample main menu",
    category: "Categories ",
    events: "Events",
    hint: "Press 'Categories' or rest the pointer on it for 0.5s to open it",
    moved: (p: string) => `Moved to the '${p}' page (demo)`,
  },
};

/** 메가 메뉴: 펼침 버튼(aria-expanded) + 묶음 링크 판. 마우스는 0.5초 머물러야 열리고, Esc·판 밖 Tab은 닫는다. */
export function MegaMenu({ locale = "ko" }: { locale?: Locale }) {
  const x = MEGA_TEXT[locale];
  const GROUPS = x.groups;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(x.home);
  const btn = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  // NN/g: 지나가다 열리지 않게 0.5초 머문 뒤 열고, 벗어나도 0.5초 기다렸다 닫는다
  const later = (next: boolean) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), 500);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="relative h-72 overflow-hidden rounded-xl border border-line bg-surface">
        <nav
          aria-label={x.nav}
          onMouseLeave={() => later(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && open) {
              stop(e);
              setOpen(false);
              btn.current?.focus();
            }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
          }}
        >
          <ul className="flex h-12 items-center gap-4 border-b border-line px-4 text-sm font-semibold">
            <li aria-hidden="true" className="h-3 w-12 rounded bg-ink" />
            <li>
              <button
                ref={btn}
                type="button"
                aria-expanded={open}
                aria-controls={id}
                onClick={() => {
                  clearTimeout(timer.current);
                  setOpen(!open);
                }}
                onMouseEnter={() => later(true)}
                className="flex h-9 items-center gap-1 rounded-lg px-2 hover:bg-plate aria-expanded:text-accent"
              >
                {x.category}
                <span aria-hidden="true">{open ? "▴" : "▾"}</span>
              </button>
              <div id={id} hidden={!open} onMouseEnter={() => clearTimeout(timer.current)} className="absolute inset-x-0 top-12 z-10 border-b border-line bg-surface p-4 shadow-lg">
                <div className="grid grid-cols-3 gap-3">
                  {GROUPS.map((g) => (
                    <div key={g.title}>
                      <p id={`${id}-${g.title}`} className="text-xs font-bold text-ink-muted">
                        {g.title}
                      </p>
                      <ul aria-labelledby={`${id}-${g.title}`} className="mt-2 space-y-1.5 text-sm">
                        {g.links.map((l) => (
                          <li key={l}>
                            <a
                              href={`#${l}`}
                              aria-current={page === l ? "page" : undefined}
                              onClick={(e) => {
                                e.preventDefault();
                                setPage(l);
                                setOpen(false);
                                btn.current?.focus();
                              }}
                              className="font-semibold hover:text-accent aria-[current=page]:text-accent"
                            >
                              {l}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </li>
            <li>
              <a
                href={`#${x.events}`}
                aria-current={page === x.events ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setPage(x.events);
                }}
                className="px-2 text-ink-muted aria-[current=page]:text-accent"
              >
                {x.events}
              </a>
            </li>
          </ul>
        </nav>
        <div className="p-4">
          <p className="font-bold">{page}</p>
          <div aria-hidden="true" className="mt-3 grid grid-cols-3 gap-2">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-14 rounded-md bg-plate" />
            ))}
          </div>
        </div>
      </div>
      <Status>{page === x.home ? x.hint : x.moved(page)}</Status>
    </div>
  );
}

type SideKey = "dashboard" | "orders" | "settings" | "account" | "alerts" | "security" | "help";

const SIDE: { name: SideKey; children?: SideKey[] }[] = [
  { name: "dashboard" },
  { name: "orders" },
  { name: "settings", children: ["account", "alerts", "security"] },
  { name: "help" },
];

const SIDE_TEXT = {
  ko: {
    labels: { dashboard: "대시보드", orders: "주문", settings: "설정", account: "계정", alerts: "알림", security: "보안", help: "도움말" },
    nav: "관리 메뉴",
    crumb: "설정 ›",
    note: "메뉴는 본문 옆에 늘 펼쳐져 있어요. '설정' 묶음은 눌러서 접고 펼 수 있어요.",
  },
  en: {
    labels: { dashboard: "Dashboard", orders: "Orders", settings: "Settings", account: "Account", alerts: "Notifications", security: "Security", help: "Help" },
    nav: "Admin",
    crumb: "Settings ›",
    note: "The menu always stays open next to the content. Tap the 'Settings' group to collapse or expand it.",
  },
};

/** 사이드 내비게이션: 링크 목록 + 펼침 버튼 묶음. 지금 페이지는 aria-current, 화살표 조작은 없다(Tab으로 지남). */
export function SideNavigation({ locale = "ko" }: { locale?: Locale }) {
  const x = SIDE_TEXT[locale];
  const id = useId();
  const [cur, setCur] = useState<SideKey>("alerts");
  const [open, setOpen] = useState(true);
  const link = (name: SideKey, sub = false) => (
    <a
      href={`#${x.labels[name]}`}
      aria-current={cur === name ? "page" : undefined}
      onClick={(e) => {
        e.preventDefault();
        setCur(name);
      }}
      className={`relative flex h-9 items-center rounded-lg text-sm font-semibold text-ink-muted hover:bg-surface aria-[current=page]:bg-surface aria-[current=page]:text-accent aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-1.5 aria-[current=page]:before:left-0 aria-[current=page]:before:w-1 aria-[current=page]:before:rounded aria-[current=page]:before:bg-accent ${sub ? "pl-7" : "pl-3"}`}
    >
      {x.labels[name]}
    </a>
  );
  const inGroup = SIDE[2].children!.includes(cur);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex min-h-64 overflow-hidden rounded-xl border border-line">
        <nav aria-label={x.nav} className="w-36 shrink-0 bg-plate p-2">
          <ul className="space-y-1">
            {SIDE.map((s) =>
              s.children ? (
                <li key={s.name}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => setOpen(!open)}
                    className={`flex h-9 w-full items-center justify-between rounded-lg px-3 text-sm font-semibold hover:bg-surface ${inGroup && !open ? "text-accent" : "text-ink-muted"}`}
                  >
                    {x.labels[s.name]}
                    <span aria-hidden="true">{open ? "▴" : "▾"}</span>
                  </button>
                  <ul id={id} hidden={!open} className="mt-1 space-y-1">
                    {s.children.map((c) => (
                      <li key={c}>{link(c, true)}</li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={s.name}>{link(s.name)}</li>
              ),
            )}
          </ul>
        </nav>
        <div className="min-w-0 flex-1 bg-surface p-3">
          <p className="text-xs text-ink-muted">{inGroup ? x.crumb : " "}</p>
          <p className="font-bold">{x.labels[cur]}</p>
          <div aria-hidden="true" className="mt-2 space-y-2">
            <div className="h-3 w-3/4 rounded bg-plate" />
            <div className="h-3 rounded bg-plate" />
            <div className="h-3 w-1/2 rounded bg-plate" />
          </div>
        </div>
      </div>
      <p className="mt-2 text-xs text-ink-muted">{x.note}</p>
    </div>
  );
}

const STEPS = ["장바구니", "배송", "결제"];

const STEP_TEXT = {
  ko: {
    steps: STEPS,
    nav: "주문 단계",
    state: { 완료: "완료", 현재: "현재", 남음: "남음" },
    done: "주문 완료",
    heading: (k: number, n: number, s: string) => `${k}/${n}단계 · ${s}`,
    doneNote: "체험이라 실제로 주문되지 않았어요.",
    note: "끝낸 단계(✓)는 눌러서 돌아갈 수 있어요.",
    restart: "처음부터",
    prev: "이전",
    order: "주문하기",
    next: "다음",
  },
  en: {
    steps: ["Cart", "Shipping", "Payment"],
    nav: "Checkout steps",
    state: { 완료: "completed", 현재: "current", 남음: "not started" },
    done: "Order placed",
    heading: (k: number, n: number, s: string) => `Step ${k} of ${n} · ${s}`,
    doneNote: "This is a demo, so no order was actually placed.",
    note: "You can tap a completed step (✓) to go back to it.",
    restart: "Start over",
    prev: "Back",
    order: "Place order",
    next: "Next",
  },
};

/** 단계 표시기: <ol>, 지금 단계 aria-current="step", 끝낸 단계만 돌아가기 가능. 단계가 바뀌면 그 화면 제목으로 초점. */
export function StepIndicator({ locale = "ko" }: { locale?: Locale }) {
  const x = STEP_TEXT[locale];
  const STEPS = x.steps;
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);
  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };
  const done = step === STEPS.length;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <nav aria-label={x.nav}>
        <ol className="flex items-start">
          {STEPS.map((s, i) => {
            const state = i < step ? "완료" : i === step ? "현재" : "남음";
            const dot = (
              <span
                aria-hidden="true"
                className={`grid size-8 place-items-center rounded-full text-sm font-bold ${
                  state === "완료" ? "bg-accent text-accent-ink" : state === "현재" ? "border-2 border-accent bg-surface text-accent" : "border border-line bg-surface text-ink-muted"
                }`}
              >
                {state === "완료" ? "✓" : i + 1}
              </span>
            );
            const name = (
              <span className={`text-sm ${state === "현재" ? "font-bold text-ink" : state === "완료" ? "font-semibold" : "text-ink-muted"}`}>
                {s}
                <span className="sr-only"> ({x.state[state]})</span>
              </span>
            );
            return (
              <li key={s} aria-current={state === "현재" ? "step" : undefined} className="relative flex flex-1 flex-col items-center gap-1 text-center">
                {i > 0 && <span aria-hidden="true" className={`absolute top-4 right-1/2 -z-0 h-0.5 w-full ${i <= step ? "bg-accent" : "bg-line"}`} />}
                <span className="relative flex flex-col items-center gap-1">
                  {state === "완료" ? (
                    <button type="button" onClick={() => go(i)} className="flex flex-col items-center gap-1 rounded-lg text-accent underline underline-offset-2">
                      {dot}
                      {name}
                    </button>
                  ) : (
                    <>
                      {dot}
                      {name}
                    </>
                  )}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="mt-4 rounded-xl border border-line bg-surface p-4">
        <h4 ref={heading} tabIndex={-1} className="font-bold outline-none">
          {done ? x.done : x.heading(step + 1, STEPS.length, STEPS[step])}
        </h4>
        <p className="mt-1 text-sm text-ink-muted">{done ? x.doneNote : x.note}</p>
        <div className="mt-3 flex gap-2">
          {done ? (
            <button type="button" className={secondaryBtn} onClick={() => go(0)}>
              {x.restart}
            </button>
          ) : (
            <>
              {step > 0 && (
                <button type="button" className={secondaryBtn} onClick={() => go(step - 1)}>
                  {x.prev}
                </button>
              )}
              <button type="button" className={primaryBtn} onClick={() => go(step + 1)}>
                {step === STEPS.length - 1 ? x.order : x.next}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const SLIDES = [
  { t: "여름 세일", c: "bg-accent-soft" },
  { t: "신상품", c: "bg-plate" },
  { t: "무료 배송", c: "bg-accent-soft" },
  { t: "리뷰 이벤트", c: "bg-plate" },
  { t: "앱 쿠폰", c: "bg-accent-soft" },
];

const PAGE_TEXT = {
  ko: {
    slides: SLIDES,
    role: "캐러셀",
    label: "이번 주 소식",
    prev: "이전 장",
    next: "다음 장",
    dot: (k: number) => `${k}번째 장`,
  },
  en: {
    slides: [
      { t: "Summer sale", c: "bg-accent-soft" },
      { t: "New arrivals", c: "bg-plate" },
      { t: "Free shipping", c: "bg-accent-soft" },
      { t: "Review event", c: "bg-plate" },
      { t: "App coupon", c: "bg-accent-soft" },
    ],
    role: "carousel",
    label: "This week’s news",
    prev: "Previous slide",
    next: "Next slide",
    dot: (k: number) => `Slide ${k}`,
  },
};

/** 페이지 표시점: 점마다 이름 있는 버튼(지금 것 aria-current), 누르는 영역 24px 이상. 이전·다음과 '3 / 5' 글을 함께. */
export function PageIndicator({ locale = "ko" }: { locale?: Locale }) {
  const x = PAGE_TEXT[locale];
  const SLIDES = x.slides;
  const [i, setI] = useState(0);
  const n = SLIDES.length;
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <section aria-roledescription={x.role} aria-label={x.label}>
        <div className={`grid h-32 place-items-center rounded-xl text-lg font-bold ${SLIDES[i].c}`} aria-live="polite">
          {SLIDES[i].t}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <button type="button" aria-label={x.prev} disabled={i === 0} onClick={() => setI(i - 1)} className={`${iconBtn} disabled:opacity-40`}>
            <span aria-hidden="true">‹</span>
          </button>
          <div className="flex items-center">
            {SLIDES.map((s, k) => (
              <button
                key={s.t}
                type="button"
                aria-label={x.dot(k + 1)}
                aria-current={k === i ? "true" : undefined}
                onClick={() => setI(k)}
                className="group grid h-8 w-7 place-items-center rounded-full"
              >
                <span aria-hidden="true" className={`block h-2 rounded-full transition-[width] motion-reduce:transition-none ${k === i ? "w-5 bg-accent" : "w-2 bg-ink-muted/50 group-hover:bg-ink-muted"}`} />
              </button>
            ))}
          </div>
          <button type="button" aria-label={x.next} disabled={i === n - 1} onClick={() => setI(i + 1)} className={`${iconBtn} disabled:opacity-40`}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
        <p className="mt-1 text-center text-sm font-semibold tabular-nums text-ink-muted">
          {i + 1} / {n}
        </p>
      </section>
    </div>
  );
}

const TOC_TEXT = {
  ko: {
    sections: [
      { id: "apply", t: "신청 방법", p: "주문 내역에서 '환불 신청'을 눌러요. 사진을 함께 올리면 빨라요." },
      { id: "period", t: "신청 기간", p: "받은 날로부터 7일 안에 신청할 수 있어요. 주말도 셈에 들어가요." },
      { id: "fee", t: "배송비", p: "단순 변심이면 왕복 배송비 6,000원을 빼고 돌려드려요." },
      { id: "refund", t: "돌려받는 때", p: "물건이 창고에 도착하면 3영업일 안에 결제 수단으로 돌려드려요." },
    ],
    nav: "이 페이지 목차",
    heading: "이 페이지에서",
    region: "환불 안내 글",
    title: "환불 안내",
  },
  en: {
    sections: [
      { id: "apply", t: "How to apply", p: "Tap 'Request refund' in your order history. Attaching a photo speeds things up." },
      { id: "period", t: "Deadline", p: "You can apply within 7 days of receiving the item. Weekends count too." },
      { id: "fee", t: "Shipping fee", p: "If you simply changed your mind, we refund you minus the $6.00 round-trip shipping fee." },
      { id: "refund", t: "When you get paid back", p: "Once the item reaches our warehouse, we refund your payment method within 3 business days." },
    ],
    nav: "On this page",
    heading: "On this page",
    region: "Refund guide",
    title: "Refund guide",
  },
};

/** 목차: 같은 글 안 구역으로 건너뛰는 링크. 글 상자를 스크롤하면 지금 읽는 구역 링크에 aria-current. */
export function TableOfContents({ locale = "ko" }: { locale?: Locale }) {
  const x = TOC_TEXT[locale];
  const SECTIONS = x.sections;
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(SECTIONS[0].id);
  const el = (sid: string) => document.getElementById(`${id}-${sid}`);

  // shortcut: 작은 상자 하나라 스크롤 때 위치를 직접 잰다. 실제 페이지는 IntersectionObserver로 바꾼다.
  const onScroll = () => {
    const b = box.current!;
    if (b.scrollTop + b.clientHeight >= b.scrollHeight - 2) return setCur(SECTIONS.at(-1)!.id);
    let now = SECTIONS[0].id;
    for (const s of SECTIONS) if (el(s.id)!.offsetTop - b.offsetTop - b.scrollTop <= 24) now = s.id;
    setCur(now);
  };

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-col gap-3 sm:flex-row-reverse">
        <nav aria-label={x.nav} className="shrink-0 sm:w-32">
          <p className="text-xs font-bold text-ink-muted">{x.heading}</p>
          <ol className="mt-2 flex flex-wrap gap-x-3 gap-y-1 border-line sm:block sm:space-y-1 sm:border-l-2">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${id}-${s.id}`}
                  aria-current={cur === s.id ? "true" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    const h = el(s.id)!;
                    box.current!.scrollTo({ top: h.offsetTop - box.current!.offsetTop });
                    h.focus({ preventScroll: true });
                    setCur(s.id);
                  }}
                  className="block text-sm text-ink-muted hover:text-ink aria-[current=true]:font-bold aria-[current=true]:text-accent sm:-ml-0.5 sm:border-l-2 sm:border-transparent sm:pl-3 sm:aria-[current=true]:border-accent"
                >
                  {s.t}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div ref={box} onScroll={onScroll} tabIndex={0} role="region" aria-label={x.region} className="relative h-52 min-w-0 overflow-y-auto sm:flex-1 rounded-xl border border-line bg-surface p-4">
          <h4 className="text-lg font-bold">{x.title}</h4>
          {SECTIONS.map((s) => (
            <section key={s.id} aria-labelledby={`${id}-${s.id}`} className="mt-4">
              <h5 id={`${id}-${s.id}`} tabIndex={-1} className="font-bold outline-none">
                {s.t}
              </h5>
              <p className="mt-1 text-sm leading-6">{s.p}</p>
              <div aria-hidden="true" className="mt-2 space-y-1.5">
                <div className="h-2.5 rounded bg-plate" />
                <div className="h-2.5 w-4/5 rounded bg-plate" />
                <div className="h-2.5 w-3/5 rounded bg-plate" />
              </div>
            </section>
          ))}
          <div className="h-24" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

const SKIP_TEXT = {
  ko: {
    intro: "아래 모형 페이지는 Tab을 누르면 맨 앞에 '본문 바로가기'가 나타나요.",
    skipped: "본문으로 건너뛰었어요 — 메뉴 6개를 지나지 않았어요",
    skip: "본문 바로가기",
    nav: "모형 페이지 메뉴",
    menu: ["소개", "상품", "매장", "고객센터", "로그인", "장바구니"],
    clicked: (m: string) => `'${m}' 메뉴를 눌렀어요 (체험)`,
    heading: "오늘의 추천 상품",
    firstBtn: "본문 첫 버튼을 눌렀어요",
    more: "자세히 보기",
  },
  en: {
    intro: "In the mock page below, pressing Tab makes 'Skip to main content' appear first.",
    skipped: "Skipped to the main content — without going through the 6 menu items",
    skip: "Skip to main content",
    nav: "Mock page menu",
    menu: ["About", "Products", "Stores", "Support", "Sign in", "Cart"],
    clicked: (m: string) => `Clicked the '${m}' menu (demo)`,
    heading: "Today’s picks",
    firstBtn: "Clicked the first button in the main content",
    more: "View details",
  },
};

/** 건너뛰기 링크: 모형 페이지의 첫 Tab 자리에서만 보이고, 누르면 메뉴를 건너 본문 제목으로 초점. */
export function SkipLink({ locale = "ko" }: { locale?: Locale }) {
  const x = SKIP_TEXT[locale];
  const id = useId();
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm text-ink-muted">{x.intro}</p>
      <div className="relative mt-2 overflow-hidden rounded-xl border border-line bg-surface">
        <a
          href={`#${id}`}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(id)?.focus();
            setMsg(x.skipped);
          }}
          className="absolute top-2 left-2 z-10 -translate-y-16 rounded-lg bg-accent px-3 py-2 text-sm font-bold text-accent-ink focus:translate-y-0"
        >
          {x.skip}
        </a>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-line px-3 py-3 text-sm">
          <span aria-hidden="true" className="h-3 w-10 rounded bg-ink" />
          <nav aria-label={x.nav}>
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {x.menu.map((m) => (
                <li key={m}>
                  <a href={`#${m}`} onClick={(e) => {
                      e.preventDefault();
                      setMsg(x.clicked(m));
                    }} className="font-semibold text-ink-muted hover:text-ink">
                    {m}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="p-3">
          <h4 id={id} tabIndex={-1} className="font-bold outline-none focus:underline focus:decoration-accent focus:decoration-2 focus:underline-offset-4">
            {x.heading}
          </h4>
          <button type="button" onClick={() => setMsg(x.firstBtn)} className={`${secondaryBtn} mt-2 h-9`}>
            {x.more}
          </button>
        </div>
      </div>
      <Status>{msg}</Status>
    </div>
  );
}

const MENUBAR_TEXT = {
  ko: {
    menus: [
      { name: "파일", items: ["새 문서", "열기", "저장"] },
      { name: "편집", items: ["실행 취소", "복사", "붙여넣기"] },
      { name: "보기", items: ["글자 크게", "전체 화면"] },
    ],
    ran: (name: string) => `'${name}'을(를) 실행했어요 (체험)`,
    label: "글 편집기 메뉴",
    hint: "메뉴 이름에서 ←/→, ↓로 열어 보세요",
  },
  en: {
    menus: [
      { name: "File", items: ["New document", "Open", "Save"] },
      { name: "Edit", items: ["Undo", "Copy", "Paste"] },
      { name: "View", items: ["Larger text", "Full screen"] },
    ],
    ran: (name: string) => `Ran '${name}' (demo)`,
    label: "Document editor menu",
    hint: "Use ←/→ on the menu names and ↓ to open one",
  },
};

/** APG 메뉴바: Tab은 한 번만 멈추고 ←/→로 메뉴 이름, ↓·Enter로 열어 첫 명령, 열린 채 ←/→는 옆 메뉴, Esc는 닫고 이름으로. */
export function Menubar({ locale = "ko" }: { locale?: Locale }) {
  const x = MENUBAR_TEXT[locale];
  const MENUS = x.menus;
  const id = useId();
  const [top, setTop] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [item, setItem] = useState(0);
  const [msg, setMsg] = useState("");
  const topRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = MENUS.length;

  useEffect(() => {
    if (open === null) return;
    itemRefs.current[item]?.focus();
  }, [open, item]);

  const focusTop = (i: number) => {
    setTop(i);
    topRefs.current[i]?.focus();
  };
  const openMenu = (i: number, at = 0) => {
    setTop(i);
    setItem(at);
    setOpen(i);
  };
  const close = () => {
    setOpen(null);
    topRefs.current[top]?.focus();
  };
  const run = (name: string) => {
    setMsg(x.ran(name));
    close();
  };

  const onTopKey = (e: KeyboardEvent, i: number) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowLeft") {
      e.preventDefault();
      focusTop((i + (k === "ArrowRight" ? 1 : -1) + n) % n);
    } else if (k === "Home" || k === "End") {
      e.preventDefault();
      focusTop(k === "Home" ? 0 : n - 1);
    } else if (k === "ArrowDown" || k === "Enter" || k === " ") {
      e.preventDefault();
      openMenu(i);
    } else if (k === "ArrowUp") {
      e.preventDefault();
      openMenu(i, MENUS[i].items.length - 1);
    }
  };

  const onItemKey = (e: KeyboardEvent, m: number) => {
    const len = MENUS[m].items.length;
    const k = e.key;
    if (k === "Escape") {
      stop(e);
      close();
    } else if (k === "ArrowDown" || k === "ArrowUp") {
      e.preventDefault();
      setItem((item + (k === "ArrowDown" ? 1 : -1) + len) % len);
    } else if (k === "Home" || k === "End") {
      e.preventDefault();
      setItem(k === "Home" ? 0 : len - 1);
    } else if (k === "ArrowRight" || k === "ArrowLeft") {
      e.preventDefault();
      openMenu((m + (k === "ArrowRight" ? 1 : -1) + n) % n);
    } else if (k === "Tab") {
      // 메뉴 이름으로 초점을 옮긴 뒤 기본 Tab이 메뉴바 밖으로 나가게 한다
      topRefs.current[m]?.focus();
      setOpen(null);
    }
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="min-h-56 rounded-xl border border-line bg-surface">
        <ul role="menubar" aria-label={x.label} className="relative flex gap-1 border-b border-line p-1">
          {MENUS.map((m, i) => (
            <li key={m.name} role="none" className="relative">
              <button
                ref={(el) => {
                  topRefs.current[i] = el;
                }}
                type="button"
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={open === i}
                aria-controls={`${id}-${i}`}
                tabIndex={top === i ? 0 : -1}
                onKeyDown={(e) => onTopKey(e, i)}
                onClick={() => (open === i ? setOpen(null) : openMenu(i))}
                className="h-9 rounded-lg px-3 text-sm font-semibold hover:bg-plate aria-expanded:bg-accent-soft aria-expanded:text-accent"
              >
                {m.name}
              </button>
              {open === i && (
                <ul
                  id={`${id}-${i}`}
                  role="menu"
                  aria-label={m.name}
                  onBlur={(e) => {
                    if (!e.currentTarget.parentElement?.parentElement?.contains(e.relatedTarget as Node | null)) setOpen(null);
                  }}
                  className="absolute top-full left-0 z-10 mt-1 w-40 rounded-xl border border-line bg-surface p-1 shadow-lg"
                >
                  {m.items.map((it, k) => (
                    <li key={it} role="none">
                      <button
                        ref={(el) => {
                          itemRefs.current[k] = el;
                        }}
                        type="button"
                        role="menuitem"
                        tabIndex={-1}
                        onKeyDown={(e) => onItemKey(e, i)}
                        onClick={() => run(it)}
                        className="flex h-9 w-full items-center rounded-lg px-3 text-left text-sm hover:bg-plate focus:bg-accent-soft focus:outline-none"
                      >
                        {it}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="space-y-2 p-4">
          <div className="h-3 w-2/3 rounded bg-plate" />
          <div className="h-3 rounded bg-plate" />
          <div className="h-3 w-4/5 rounded bg-plate" />
        </div>
      </div>
      <Status>{msg || x.hint}</Status>
    </div>
  );
}
