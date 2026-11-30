"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Controls, ReducedNote, Select } from "./MotionMore";
import { secondaryBtn } from "./ui";

// T-16 모션 보강: 스크롤 계열은 작은 스크롤 상자 안에서, 나머지는 공용 규칙(고르면 바로 재생, 움직임 줄이기면
// 저절로 재생하지 않고 누를 때만)대로 체험한다. 브라우저 지원 여부는 있는 그대로 알린다.

const SPEED = [
  { value: 300, label: "빠르게 300ms" },
  { value: 600, label: "보통 600ms" },
  { value: 1200, label: "느리게 1200ms" },
];
const noop = () => () => {};
const scrollBox = "mt-2 overflow-auto rounded-xl bg-surface p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const caption = "text-sm font-medium text-ink-muted";
const pressed = "aria-pressed:border-accent aria-pressed:bg-accent-soft";

/** CSS 지원 여부: 서버 렌더 중에는 null(아무 말도 하지 않음) */
const useSupports = (test: string) => useSyncExternalStore(noop, () => CSS.supports(test), () => null);

/* ───────── 스크롤 트리거 애니메이션 ───────── */

const SPEED_EN = [
  { value: 300, label: "Fast 300ms" },
  { value: 600, label: "Normal 600ms" },
  { value: 1200, label: "Slow 1200ms" },
];

const TRIGGER_TEXT = {
  ko: {
    speed: SPEED,
    time: "재생 시간",
    play: "재생",
    once: "처음 보일 때 한 번",
    every: "보일 때마다",
    top: "맨 위로",
    yes: "이 브라우저는 CSS animation-trigger를 지원해요. 이 체험은 어디서나 되도록 IntersectionObserver로 재생해요.",
    no: "이 브라우저에는 CSS animation-trigger가 없어요(MDN: 실험 단계). 그래서 IntersectionObserver로 재생해요.",
    reduced: "움직임 줄이기 설정이라 카드가 움직이지 않고 바로 보여요.",
    box: "스크롤 트리거 체험 상자",
    down: "↓ 아래로",
    cards: ["새 기능 하나", "새 기능 둘", "새 기능 셋"],
  },
  en: {
    speed: SPEED_EN,
    time: "Duration",
    play: "Play",
    once: "Once, the first time it appears",
    every: "Every time it appears",
    top: "Back to top",
    yes: "This browser supports CSS animation-trigger. This demo plays with IntersectionObserver so it works everywhere.",
    no: "This browser doesn't have CSS animation-trigger (MDN: experimental). So it plays with IntersectionObserver.",
    reduced: "Reduce motion is on, so the cards appear right away without moving.",
    box: "Scroll-triggered demo box",
    down: "↓ Scroll down",
    cards: ["New feature one", "New feature two", "New feature three"],
  },
};

export function ScrollTriggeredAnimation({ locale = "ko" }: { locale?: Locale }) {
  const t = TRIGGER_TEXT[locale];
  const reduced = useReducedMotion();
  const [ms, setMs] = useState(600);
  const [once, setOnce] = useState("once");
  const [played, setPlayed] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = useSupports("animation-trigger: none");
  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const cards = [...root.querySelectorAll<HTMLElement>("[data-card]")];
    cards.forEach((c) => (c.dataset.shown = ""));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting && !el.dataset.shown) {
            el.dataset.shown = "1";
            setPlayed((n) => n + 1);
            // 움직임 줄이기면 바로 보이게(움직임 없이)
            if (!reduced) el.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], { duration: ms, easing: "cubic-bezier(0.2, 0, 0, 1)" });
          } else if (!e.isIntersecting && once === "every") el.dataset.shown = "";
        }
      },
      { root, threshold: 0.3 },
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [ms, once, reduced]);
  return (
    <div>
      <Controls>
        <Select label={t.time} value={ms} options={t.speed} onChange={setMs} />
        <Select label={t.play} value={once} options={[{ value: "once", label: t.once }, { value: "every", label: t.every }]} onChange={setOnce} />
        <button type="button" className={secondaryBtn} onClick={() => box.current?.scrollTo({ top: 0 })}>
          {t.top}
        </button>
      </Controls>
      <p data-support className="mt-3 text-sm text-ink-muted">
        {css === null ? "" : css ? t.yes : t.no}
      </p>
      {reduced && <p className="mt-1 text-sm text-ink-muted">{t.reduced}</p>}
      <figure data-stage className="mt-2 min-w-0">
        {locale === "en" ? (
          <figcaption className={caption}>
            Scroll down inside the box · played <span data-played className="tabular-nums">{played}</span> {played === 1 ? "time" : "times"}
          </figcaption>
        ) : (
          <figcaption className={caption}>
            상자 안을 아래로 스크롤해 보세요 · 재생 <span data-played className="tabular-nums">{played}</span>번
          </figcaption>
        )}
        <div ref={box} tabIndex={0} role="region" aria-label={t.box} className={`${scrollBox} h-56`}>
          <p className="text-sm text-ink-muted">{t.down}</p>
          <div className="h-48" />
          {t.cards.map((c) => (
            <div key={c} data-card className="mb-24 rounded-xl bg-plate p-4 font-semibold">
              {c}
            </div>
          ))}
        </div>
      </figure>
    </div>
  );
}

/* ───────── 스크롤 스냅 ───────── */

const SNAP_TEXT = {
  ko: {
    snapped: (n: number) => `${n}번 카드에 맞춰 섰어요`,
    between: "카드 사이에 멈췄어요",
    none: "none (스냅 없음)",
    proximity: "x proximity (가까우면 맞춤)",
    mandatory: "x mandatory (반드시 맞춤)",
    cap: "옆으로 넘기다 멈춰 보세요 · scroll-snap-type: ",
    box: "스크롤 스냅 체험 상자",
    card: "카드 ",
  },
  en: {
    snapped: (n: number) => `Snapped to card ${n}`,
    between: "Stopped between cards",
    none: "none (no snap)",
    proximity: "x proximity (snaps when close)",
    mandatory: "x mandatory (always snaps)",
    cap: "Swipe sideways and stop · scroll-snap-type: ",
    box: "Scroll snap demo box",
    card: "Card ",
  },
};

export function ScrollSnap({ locale = "ko" }: { locale?: Locale }) {
  const t = SNAP_TEXT[locale];
  const [type, setType] = useState("x mandatory");
  const box = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState("");
  const measure = () => {
    const el = box.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-snap]");
    const w = (card?.offsetWidth ?? 1) + 12;
    const i = el.scrollLeft / w;
    setAt(Math.abs(i - Math.round(i)) < 0.05 ? t.snapped(Math.round(i) + 1) : t.between);
  };
  return (
    <div>
      <Controls>
        <Select
          label="scroll-snap-type"
          value={type}
          options={[
            { value: "none", label: t.none },
            { value: "x proximity", label: t.proximity },
            { value: "x mandatory", label: t.mandatory },
          ]}
          onChange={(v) => {
            setType(v);
            setAt("");
          }}
        />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{t.cap}{type}</figcaption>
        <div
          ref={box}
          tabIndex={0}
          role="region"
          aria-label={t.box}
          onScroll={() => {
            clearTimeout(Number(box.current?.dataset.t));
            if (box.current) box.current.dataset.t = String(window.setTimeout(measure, 150));
          }}
          style={{ scrollSnapType: type }}
          className={`${scrollBox} flex gap-3`}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} data-snap style={{ scrollSnapAlign: "start" }} className="grid h-28 w-[70%] shrink-0 place-items-center rounded-xl bg-plate text-lg font-bold">
              {t.card}{n}
            </div>
          ))}
        </div>
        <p role="status" className="mt-2 min-h-5 text-sm">
          {at}
        </p>
      </figure>
    </div>
  );
}

/* ───────── 부드러운 스크롤 ───────── */

const SMOOTH_TEXT = {
  ko: {
    smooth: "smooth (부드럽게)",
    instant: "instant (즉시)",
    group: "이동할 절",
    cap: "버튼을 누르면 상자 안에서 그 절로 옮겨요 · ",
    box: "부드러운 스크롤 체험 상자",
    body: "이 절의 내용",
    note: "속도·곡선은 브라우저가 정해요(MDN). 움직임 줄이기 설정이면 사이트에서는 즉시 이동으로 바꾸길 권해요(이 사전의 설명).",
  },
  en: {
    smooth: "smooth (glide)",
    instant: "instant (jump)",
    group: "Section to go to",
    cap: "Press a button to move to that section inside the box · ",
    box: "Smooth scrolling demo box",
    body: "This section's content",
    note: "The browser decides the speed and curve (MDN). Under the reduce-motion setting, sites should switch to an instant jump (this dictionary's note).",
  },
};

export function SmoothScrolling({ locale = "ko" }: { locale?: Locale }) {
  const t = SMOOTH_TEXT[locale];
  const [behavior, setBehavior] = useState<ScrollBehavior>("smooth");
  const box = useRef<HTMLDivElement>(null);
  const go = (i: number) => {
    const el = box.current;
    const target = el?.querySelector<HTMLElement>(`[data-part="${i}"]`);
    if (!el || !target) return;
    // 상자가 relative라 offsetTop은 상자 기준
    el.scrollTo({ top: target.offsetTop - 12, behavior });
  };
  return (
    <div>
      <Controls>
        <Select
          label="scroll-behavior"
          value={behavior}
          options={[
            { value: "smooth", label: t.smooth },
            { value: "instant", label: t.instant },
          ]}
          onChange={setBehavior}
        />
        <div role="group" aria-label={t.group} className="flex gap-2 [&:lang(en)]:flex-wrap">
          {[1, 2, 3, 4].map((i) => (
            <button key={i} type="button" className={secondaryBtn} onClick={() => go(i)}>
              {locale === "en" ? `Section ${i}` : <>{i}절로</>}
            </button>
          ))}
        </div>
      </Controls>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{t.cap}{behavior}</figcaption>
        <div ref={box} tabIndex={0} role="region" aria-label={t.box} className={`${scrollBox} relative h-48`}>
          {[1, 2, 3, 4].map((i) => (
            <section key={i} data-part={i} className="mb-3 h-40 rounded-xl bg-plate p-3">
              <h4 className="font-bold">{locale === "en" ? `Section ${i}` : <>{i}절</>}</h4>
              <p className="text-sm text-ink-muted">{t.body}</p>
            </section>
          ))}
        </div>
      </figure>
      <p className="mt-2 text-xs text-ink-muted">{t.note}</p>
    </div>
  );
}

/* ───────── 오버스크롤 바운스 ───────── */

const OSB_TEXT = {
  ko: {
    label: "안쪽 목록의 overscroll-behavior",
    auto: "auto (바깥으로 이어짐)",
    contain: "contain (바깥으로 안 이어짐)",
    none: "none (이어지지 않고 바운스도 막음)",
    button: "바운스 흉내 보기",
    reduced: "움직임 줄이기 설정이어도 버튼을 누르면 흉내를 보여 드려요.",
    cap: "안쪽 목록을 끝까지 내린 뒤 계속 굴려 보세요 · 바깥 상자 위치 ",
    outer: "바깥 스크롤 상자",
    inner: "안쪽 목록",
    outerTitle: "바깥 상자",
    item: (n: number) => `알림 ${n}`,
    rest: "바깥 상자의 나머지 내용",
    note: "진짜 바운스는 터치·트랙패드와 브라우저에 따라 보여요(MDN: 모바일 브라우저가 흔히 준다). 버튼은 이 사전의 흉내예요.",
  },
  en: {
    label: "overscroll-behavior of the inner list",
    auto: "auto (chains to the outer box)",
    contain: "contain (doesn't chain to the outer box)",
    none: "none (no chaining, and no bounce either)",
    button: "Show a bounce simulation",
    reduced: "Even with Reduce motion on, pressing the button shows the simulation.",
    cap: "Scroll the inner list to the end, then keep scrolling · Outer box position ",
    outer: "Outer scroll box",
    inner: "Inner list",
    outerTitle: "Outer box",
    item: (n: number) => `Notification ${n}`,
    rest: "The rest of the outer box's content",
    note: "A real bounce depends on touch or trackpad input and the browser (MDN: mobile browsers commonly provide it). The button is this glossary's simulation.",
  },
};

export function OverscrollBounce({ locale = "ko" }: { locale?: Locale }) {
  const t = OSB_TEXT[locale];
  const reduced = useReducedMotion();
  const [osb, setOsb] = useState("auto");
  const [outerTop, setOuterTop] = useState(0);
  const inner = useRef<HTMLUListElement>(null);
  const bounce = () => {
    // 이 사전의 체험: 끝에서 당겼다 튕겨 돌아오는 모습을 흉내(실제 바운스는 기기·브라우저가 그린다)
    inner.current?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-28px)" }, { transform: "translateY(0)" }], { duration: 500, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
  };
  return (
    <div>
      <Controls>
        <Select
          label={t.label}
          value={osb}
          options={[
            { value: "auto", label: t.auto },
            { value: "contain", label: t.contain },
            { value: "none", label: t.none },
          ]}
          onChange={setOsb}
        />
        <button type="button" className={secondaryBtn} onClick={bounce}>
          {t.button}
        </button>
      </Controls>
      {reduced && <p className="mt-3 text-sm text-ink-muted">{t.reduced}</p>}
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>
          {t.cap}<span data-outer className="tabular-nums">{Math.round(outerTop)}</span>px
        </figcaption>
        <div tabIndex={0} role="region" aria-label={t.outer} onScroll={(e) => setOuterTop(e.currentTarget.scrollTop)} className={`${scrollBox} h-64`}>
          <p className="text-sm text-ink-muted">{t.outerTitle}</p>
          <div tabIndex={0} role="region" aria-label={t.inner} style={{ overscrollBehavior: osb }} className="mt-2 h-32 overflow-auto rounded-lg border border-line">
            <ul ref={inner} className="divide-y divide-line">
              {Array.from({ length: 8 }, (_, i) => (
                <li key={i} className="px-3 py-2 text-sm">
                  {t.item(i + 1)}
                </li>
              ))}
            </ul>
          </div>
          <div className="h-72 pt-2 text-sm text-ink-muted">{t.rest}</div>
        </div>
      </figure>
      <p className="mt-2 text-xs text-ink-muted">{t.note}</p>
    </div>
  );
}

/* ───────── 펼침·접힘 애니메이션 ───────── */

const EXPAND_TEXT = {
  ko: {
    faq: [
      { q: "배송은 얼마나 걸려요?", a: "보통 2~3일 걸려요. 섬 지역은 하루 더 걸릴 수 있어요." },
      { q: "교환할 수 있나요?", a: "받은 날부터 7일 안에 신청하면 교환할 수 있어요. 포장을 뜯지 않은 상품만 돼요." },
    ],
    speed: SPEED,
    time: "시간",
    motion: "움직임",
    on: "부드럽게 펼침",
    off: "없음 (비교: 즉시)",
    support: (ok: boolean) => `이 브라우저의 interpolate-size 지원: ${ok ? "있음" : "없음"}. 이 체험은 어디서나 되도록 grid-template-rows 0fr↔1fr로 만들어요.`,
    hint: "질문을 눌러 열고 닫아 보세요",
    instant: "즉시",
  },
  en: {
    faq: [
      { q: "How long does shipping take?", a: "Usually 2–3 days. Remote areas may take one extra day." },
      { q: "Can I exchange an item?", a: "You can request an exchange within 7 days of delivery. Only unopened items qualify." },
    ],
    speed: [
      { value: 300, label: "Fast 300ms" },
      { value: 600, label: "Normal 600ms" },
      { value: 1200, label: "Slow 1200ms" },
    ],
    time: "Duration",
    motion: "Motion",
    on: "Smooth expand",
    off: "None (comparison: instant)",
    support: (ok: boolean) => `interpolate-size support in this browser: ${ok ? "yes" : "no"}. This demo uses grid-template-rows 0fr↔1fr so it works everywhere.`,
    hint: "Click a question to open and close it",
    instant: "instant",
  },
};

export function ExpandCollapseAnimation({ locale = "ko" }: { locale?: Locale }) {
  const t = EXPAND_TEXT[locale];
  const [ms, setMs] = useState(300);
  const [animate, setAnimate] = useState("on");
  const [open, setOpen] = useState<number | null>(null);
  const css = useSupports("interpolate-size: allow-keywords");
  return (
    <div>
      <Controls>
        <Select label={t.time} value={ms} options={t.speed} onChange={setMs} />
        <Select label={t.motion} value={animate} options={[{ value: "on", label: t.on }, { value: "off", label: t.off }]} onChange={setAnimate} />
      </Controls>
      <p data-support className="mt-3 text-sm text-ink-muted">
        {css === null ? "" : t.support(css)}
      </p>
      <figure data-stage className="mt-2 min-w-0">
        <figcaption className={caption}>{t.hint} · {animate === "on" ? `${ms}ms` : t.instant}</figcaption>
        <div className="mt-2 divide-y divide-line rounded-xl bg-surface">
          {t.faq.map((f, i) => (
            <div key={f.q}>
              <h4>
                <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between px-4 py-3 text-left font-semibold">
                  {f.q}
                  <span aria-hidden="true">{open === i ? "−" : "+"}</span>
                </button>
              </h4>
              <div
                id={`faq-${i}`}
                role="region"
                aria-label={f.q}
                inert={open !== i}
                style={{ display: "grid", gridTemplateRows: open === i ? "1fr" : "0fr", transition: animate === "on" ? `grid-template-rows ${ms}ms cubic-bezier(0.2, 0, 0, 1)` : "none" }}
              >
                <div className="overflow-hidden">
                  <p className="px-4 pb-3 text-sm">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </figure>
    </div>
  );
}

/* ───────── 레이아웃 애니메이션 (FLIP) ───────── */

const GOODS = [
  { name: "운동화", price: 89000 },
  { name: "가방", price: 45000 },
  { name: "모자", price: 19000 },
  { name: "시계", price: 120000 },
  { name: "양말", price: 6000 },
];

const GOODS_EN = ["Sneakers", "Bag", "Cap", "Watch", "Socks"];

const LAYOUT_TEXT = {
  ko: {
    speed: SPEED,
    time: "시간",
    on: "있음 (새 자리로 미끄러짐)",
    off: "없음 (비교: 순간 이동)",
    sort: "정렬",
    byName: "이름순",
    byPrice: "가격순",
    priceCap: "가격 낮은 순",
    none: "없음",
    livePrice: "가격 낮은 순으로 정렬됨",
    liveName: "이름순으로 정렬됨",
  },
  en: {
    speed: SPEED_EN,
    time: "Duration",
    on: "On (slides to the new spot)",
    off: "Off (comparison: jumps)",
    sort: "Sort",
    byName: "By name",
    byPrice: "By price",
    priceCap: "Price, low to high",
    none: "off",
    livePrice: "Sorted by price, low to high",
    liveName: "Sorted by name",
  },
};

const usd = (won: number) => "$" + (won / 1000).toFixed(2);

export function LayoutAnimation({ locale = "ko" }: { locale?: Locale }) {
  const t = LAYOUT_TEXT[locale];
  const goods = locale === "en" ? GOODS.map((g, i) => ({ ...g, name: GOODS_EN[i] })) : GOODS;
  const [ms, setMs] = useState(600);
  const [flip, setFlip] = useState("on");
  const [order, setOrder] = useState("name");
  const list = useRef<HTMLUListElement>(null);
  const before = useRef(new Map<string, DOMRect>());
  const sorted = [...goods].sort((a, b) => (order === "price" ? a.price - b.price : a.name.localeCompare(b.name, locale)));
  const sortBy = (o: string) => {
    // First: 바꾸기 전 자리를 잰다
    before.current = new Map([...(list.current?.children ?? [])].map((el) => [(el as HTMLElement).dataset.name!, el.getBoundingClientRect()]));
    setOrder(o);
  };
  useLayoutEffect(() => {
    if (flip !== "on" || !before.current.size) return;
    // Last·Invert·Play: 새 자리를 재고, 차이만큼 되돌렸다가 0으로 움직인다(transform만)
    for (const el of list.current?.children ?? []) {
      const h = el as HTMLElement;
      const a = before.current.get(h.dataset.name!);
      if (!a) continue;
      const b = h.getBoundingClientRect();
      const dy = a.top - b.top;
      if (dy) h.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: ms, easing: "cubic-bezier(0.2, 0, 0, 1)" });
    }
    before.current = new Map();
  }, [order, flip, ms]);
  return (
    <div>
      <Controls>
        <Select label={t.time} value={ms} options={t.speed} onChange={setMs} />
        <Select label="FLIP" value={flip} options={[{ value: "on", label: t.on }, { value: "off", label: t.off }]} onChange={setFlip} />
        <div role="group" aria-label={t.sort} className="flex gap-2">
          <button type="button" aria-pressed={order === "name"} onClick={() => sortBy("name")} className={`${secondaryBtn} ${pressed}`}>
            {t.byName}
          </button>
          <button type="button" aria-pressed={order === "price"} onClick={() => sortBy("price")} className={`${secondaryBtn} ${pressed}`}>
            {t.byPrice}
          </button>
        </div>
      </Controls>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{order === "price" ? t.priceCap : t.byName} · FLIP {flip === "on" ? `${ms}ms` : t.none}</figcaption>
        <ul ref={list} className="mt-2 space-y-2 rounded-xl bg-surface p-3">
          {sorted.map((g) => (
            <li key={g.name} data-name={g.name} className="flex justify-between rounded-lg bg-plate px-3 py-2 text-sm font-semibold">
              {g.name}
              <span className="tabular-nums">{locale === "en" ? usd(g.price) : <>{g.price.toLocaleString("ko-KR")}원</>}</span>
            </li>
          ))}
        </ul>
        <p role="status" className="sr-only">
          {order === "price" ? t.livePrice : t.liveName}
        </p>
      </figure>
    </div>
  );
}

/* ───────── 로티 (이 사전의 체험: 흉내) ───────── */

const LOTTIE_TEXT = {
  ko: {
    label: "재생 시간",
    speed: SPEED.slice(1).concat({ value: 2400, label: "아주 느리게 2400ms" }),
    replay: "다시 재생",
    cap: "완료 체크",
    done: "결제가 끝났어요",
    note: "이 사전의 체험: 로티 파일이 아니라 SVG로 흉내 낸 것이에요(외부 파일·라이브러리를 들이지 않으려고). 실제 로티는 애프터 이펙트로 만든 애니메이션을 JSON으로 내보내 lottie-web 같은 재생기로 그려요(LAC·에어비앤비).",
  },
  en: {
    label: "Duration",
    speed: SPEED_EN.slice(1).concat({ value: 2400, label: "Very slow 2400ms" }),
    replay: "Replay",
    cap: "Completion check",
    done: "Payment complete",
    note: "This glossary's demo: it's simulated with SVG, not a Lottie file (to avoid bringing in outside files or libraries). Real Lottie exports an animation made in After Effects as JSON and draws it with a player such as lottie-web (LAC, Airbnb).",
  },
};

export function Lottie({ locale = "ko" }: { locale?: Locale }) {
  const t = LOTTIE_TEXT[locale];
  const reduced = useReducedMotion();
  const [ms, setMs] = useState(1200);
  const svg = useRef<SVGSVGElement>(null);
  const touched = useRef(false);
  const play = () => {
    const el = svg.current;
    if (!el) return;
    el.querySelector("circle")?.animate([{ strokeDashoffset: 176 }, { strokeDashoffset: 0 }], { duration: ms * 0.6, easing: "ease-out", fill: "both" });
    el.querySelector("path")?.animate([{ strokeDashoffset: 48 }, { strokeDashoffset: 48, offset: 0.5 }, { strokeDashoffset: 0 }], { duration: ms, easing: "ease-out", fill: "both" });
    el.animate([{ transform: "scale(1)" }, { transform: "scale(1)", offset: 0.75 }, { transform: "scale(1.12)", offset: 0.88 }, { transform: "scale(1)" }], { duration: ms });
  };
  useEffect(() => {
    if (!reduced || touched.current) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ms, reduced]);
  return (
    <div>
      <Controls>
        <Select
          label={t.label}
          value={ms}
          options={t.speed}
          onChange={(v) => {
            touched.current = true;
            setMs(v);
          }}
        />
        <button
          type="button"
          className={secondaryBtn}
          onClick={() => {
            touched.current = true;
            play();
          }}
        >
          {t.replay}
        </button>
      </Controls>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{t.cap} · {ms}ms</figcaption>
        <div className="mt-2 flex items-center gap-4 rounded-xl bg-surface p-4">
          <svg ref={svg} aria-hidden="true" viewBox="0 0 64 64" className="size-16 text-[#2a8a3a]">
            <circle cx="32" cy="32" r="28" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="176" strokeDashoffset="0" />
            <path d="M20 33l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="48" strokeDashoffset="0" />
          </svg>
          <p className="font-semibold">{t.done}</p>
        </div>
      </figure>
      <p className="mt-2 text-xs text-ink-muted">{t.note}</p>
    </div>
  );
}

/* ───────── 관성 움직임 ───────── */

const FRICTION = { none: 0, soft: 0.96, strong: 0.88 } as const;

const INERTIA_TEXT = {
  ko: {
    label: "손을 뗀 뒤",
    none: "관성 없음 (바로 멈춤)",
    soft: "관성 — 마찰 약하게 (멀리 미끄러짐)",
    strong: "관성 — 마찰 세게 (금방 멈춤)",
    left: "왼쪽으로 던지기",
    right: "오른쪽으로 던지기",
    cap: "사진 줄을 손가락·마우스로 끌다가 던지듯 놓아 보세요",
    pos: (px: number) => `위치 ${px}px`,
  },
  en: {
    label: "After you let go",
    none: "No inertia (stops right away)",
    soft: "Inertia — low friction (glides far)",
    strong: "Inertia — high friction (stops soon)",
    left: "Fling left",
    right: "Fling right",
    cap: "Drag the photo strip with your finger or mouse, then let go as if flinging it",
    pos: (px: number) => `Position ${px}px`,
  },
};

export function Inertia({ locale = "ko" }: { locale?: Locale }) {
  const t = INERTIA_TEXT[locale];
  const [friction, setFriction] = useState<keyof typeof FRICTION>("soft");
  const [x, setX] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x0: number; start: number; last: number; t: number; v: number } | null>(null);
  const raf = useRef(0);
  const max = () => Math.max(0, (strip.current?.scrollWidth ?? 0) - (track.current?.clientWidth ?? 0));
  const clamp = (v: number) => Math.min(0, Math.max(-max(), v));
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  // 마찰 단계를 바꾸면 미끄러지던 움직임을 멈춘다
  useEffect(() => cancelAnimationFrame(raf.current), [friction]);
  const glide = (from: number, v: number) => {
    cancelAnimationFrame(raf.current);
    const k = FRICTION[friction];
    if (!k) return;
    let pos = from;
    let vel = v; // px / 프레임
    const step = () => {
      vel *= k;
      pos = clamp(pos + vel);
      setX(pos);
      if (Math.abs(vel) > 0.3 && pos !== 0 && pos !== -max()) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };
  const down = (e: ReactPointerEvent) => {
    cancelAnimationFrame(raf.current);
    (e.target as Element).setPointerCapture(e.pointerId);
    drag.current = { x0: e.clientX, start: x, last: e.clientX, t: performance.now(), v: 0 };
  };
  const move = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const now = performance.now();
    d.v = ((e.clientX - d.last) / Math.max(1, now - d.t)) * 16;
    d.last = e.clientX;
    d.t = now;
    setX(clamp(d.start + e.clientX - d.x0));
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (d) glide(x, d.v);
  };
  return (
    <div>
      <Controls>
        <Select
          label={t.label}
          value={friction}
          options={[
            { value: "none", label: t.none },
            { value: "soft", label: t.soft },
            { value: "strong", label: t.strong },
          ]}
          onChange={setFriction}
        />
        <button type="button" className={secondaryBtn} onClick={() => glide(clamp(x), -24)}>
          {t.left}
        </button>
        <button type="button" className={secondaryBtn} onClick={() => glide(clamp(x), 24)}>
          {t.right}
        </button>
      </Controls>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{t.cap}</figcaption>
        <div ref={track} className="mt-2 touch-pan-y overflow-hidden rounded-xl bg-surface p-3">
          <div ref={strip} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} style={{ transform: `translateX(${x}px)` }} className="flex w-max cursor-grab gap-3 select-none active:cursor-grabbing">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} aria-hidden="true" className="grid size-24 shrink-0 place-items-center rounded-lg bg-plate text-sm font-bold" style={{ background: `hsl(${i * 30} 60% 80%)`, color: "#1d1d1f" }}>
                {i + 1}
              </div>
            ))}
          </div>
        </div>
        <p data-x className="mt-2 text-sm tabular-nums">
          {t.pos(Math.round(-x))}
        </p>
      </figure>
    </div>
  );
}

/* ───────── 흔들기 ───────── */

const SHAKE_TEXT = {
  ko: {
    shake: "흔들기",
    on: "있음",
    off: "없음 (비교: 글만)",
    width: "폭",
    w5: "좌우 5px",
    w15: "좌우 15px (과함)",
    hint: "틀린 비밀번호로 로그인해 보세요 (맞는 값 1234)",
    pw: "비밀번호",
    error: "비밀번호가 맞지 않아요",
    login: "로그인",
    reduced: "움직임 줄이기 설정이라 흔들지 않고 테두리 색과 오류 글로만 알려요.",
    note: "클라우드스케이프: 오류 때 좌우 5px, 165ms의 작은 흔들림. 흔들기는 화면 낭독기에 전해지지 않아 오류 글을 함께 둬요(이 사전의 설명).",
  },
  en: {
    shake: "Shake",
    on: "On",
    off: "Off (comparison: text only)",
    width: "Width",
    w5: "5px each side",
    w15: "15px each side (too much)",
    hint: "Try logging in with a wrong password (the right one is 1234)",
    pw: "Password",
    error: "That password isn't right",
    login: "Log in",
    reduced: "With reduced motion on, it doesn't shake — the border color and error text alone tell you.",
    note: "Cloudscape: on an error, a small shake of 5px each side over 165ms. A shake isn't conveyed to screen readers, so error text goes with it (this dictionary's note).",
  },
};

export function Shake({ locale = "ko" }: { locale?: Locale }) {
  const t = SHAKE_TEXT[locale];
  const reduced = useReducedMotion();
  const [px, setPx] = useState(5);
  const [on, setOn] = useState("on");
  const [error, setError] = useState(false);
  const [value, setValue] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const submit = () => {
    if (value === "1234") return setError(false);
    setError(true);
    field.current?.focus();
    if (on === "on" && !reduced) field.current?.animate([0, -px, px, -px, px, 0].map((d) => ({ transform: `translateX(${d}px)` })), { duration: 165, easing: "ease-in-out" });
  };
  return (
    <div>
      <Controls>
        <Select label={t.shake} value={on} options={[{ value: "on", label: t.on }, { value: "off", label: t.off }]} onChange={setOn} />
        <Select label={t.width} value={px} options={[{ value: 5, label: t.w5 }, { value: 15, label: t.w15 }]} onChange={setPx} />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{t.hint}</figcaption>
        <form
          className="mt-2 rounded-xl bg-surface p-4"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <label htmlFor="shake-pw" className="text-sm font-bold">
            {t.pw}
          </label>
          <input
            ref={field}
            id="shake-pw"
            type="password"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-invalid={error || undefined}
            aria-describedby={error ? "shake-err" : undefined}
            className={`mt-1 block h-10 w-full max-w-60 rounded-lg border px-3 text-sm ${error ? "border-[#d73a49]" : "border-line"}`}
          />
          {error && (
            <p id="shake-err" className="mt-1 text-sm font-semibold text-[#c0283a] dark:text-[#ff8a96]">
              {t.error}
            </p>
          )}
          <button type="submit" className={`${secondaryBtn} mt-3`}>
            {t.login}
          </button>
        </form>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">{t.reduced}</p>}
      <p className="mt-2 text-xs text-ink-muted">{t.note}</p>
    </div>
  );
}

/* ───────── 카드 뒤집기 ───────── */

const FLIP_TEXT = {
  ko: {
    speed: SPEED,
    time: "시간",
    mode: "바꾸는 방식",
    flip: "카드 뒤집기 (rotateY)",
    fade: "크로스페이드 (비교)",
    hint: "카드를 눌러 뒷면을 보세요",
    front: "단어 카드 앞면: ",
    back: "단어 카드 뒷면: ",
    meaning: "뜻밖의 행운 — 우연히 좋은 것을 찾아내는 일",
  },
  en: {
    speed: SPEED_EN,
    time: "Duration",
    mode: "Transition",
    flip: "Card flip (rotateY)",
    fade: "Crossfade (comparison)",
    hint: "Click the card to see its back",
    front: "Word card front: ",
    back: "Word card back: ",
    meaning: "A happy accident — finding something good by chance",
  },
};

export function CardFlip({ locale = "ko" }: { locale?: Locale }) {
  const t = FLIP_TEXT[locale];
  const [ms, setMs] = useState(600);
  const [mode, setMode] = useState("flip");
  const [back, setBack] = useState(false);
  const face = "absolute inset-0 grid place-items-center rounded-xl p-4 text-center [backface-visibility:hidden]";
  return (
    <div>
      <Controls>
        <Select label={t.time} value={ms} options={t.speed} onChange={setMs} />
        <Select label={t.mode} value={mode} options={[{ value: "flip", label: t.flip }, { value: "fade", label: t.fade }]} onChange={setMode} />
      </Controls>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{t.hint}</figcaption>
        <button type="button" aria-pressed={back} onClick={() => setBack((b) => !b)} className="mt-2 block h-36 w-full max-w-72 [perspective:800px]">
          <span
            className="relative block size-full [transform-style:preserve-3d]"
            style={{ transform: mode === "flip" && back ? "rotateY(180deg)" : "none", transition: mode === "flip" ? `transform ${ms}ms cubic-bezier(0.2, 0, 0, 1)` : "none" }}
          >
            {/* 단추 이름은 보이는 면의 글 — 숨은 면은 inert로 낭독·초점에서 뺀다 */}
            <span inert={back} className={`${face} bg-accent text-xl font-bold text-accent-ink`} style={mode === "fade" ? { opacity: back ? 0 : 1, transition: `opacity ${ms}ms` } : undefined}>
              <span className="sr-only">{t.front}</span>serendipity
            </span>
            <span
              inert={!back}
              className={`${face} bg-plate text-sm font-semibold text-ink`}
              style={mode === "flip" ? { transform: "rotateY(180deg)" } : { opacity: back ? 1 : 0, transition: `opacity ${ms}ms` }}
            >
              <span className="sr-only">{t.back}</span>{t.meaning}
            </span>
          </span>
        </button>
      </figure>
    </div>
  );
}
