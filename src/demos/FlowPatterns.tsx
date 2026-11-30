"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Seg } from "./Layouts";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 흐름 조작 UI (T-08 묶음 2). 모두 체험 영역 안의 모형이다 — 실제 결제·전송·권한 요청은 없고, 개인정보를 받지 않는다.
const screen = "rounded-xl border border-line bg-plate p-3";
const heading = "font-bold outline-none";
const radioRow = "flex items-center gap-2 text-sm";
const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
/** 영어 화면의 가격: 원화의 1/1000을 달러로(18,000원 → $18.00) */
const dollars = (n: number) => `$${(n / 1000).toFixed(2)}`;

function Status({ msg }: { msg: string }) {
  return (
    <p role="status" className="mt-2 min-h-5 text-xs text-ink-muted">
      {msg}
    </p>
  );
}

/** 다음 그리기가 끝난 뒤 고른 요소로 초점을 옮긴다(조건부로 새로 그려지는 요소용). */
function useFocusAfter() {
  const target = useRef<(() => HTMLElement | null | undefined) | null>(null);
  useEffect(() => {
    const el = target.current?.();
    target.current = null;
    el?.focus();
  });
  return target;
}

function Radios<T extends string>({ name, value, onChange, options }: { name: string; value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div className="mt-2 space-y-1.5">
      {options.map(([v, label]) => (
        <label key={v} className={radioRow}>
          <input type="radio" name={name} checked={value === v} onChange={() => onChange(v)} className="size-4 accent-accent" />
          {label}
        </label>
      ))}
    </div>
  );
}

const STEPS_TEXT = {
  ko: { doneBack: " (완료, 돌아가기)", done: " (완료)" },
  en: { doneBack: " (completed, go back)", done: " (completed)" },
};

/** 단계 목록: 끝낸 단계 ✓, 지금 단계 aria-current="step". onGo가 있으면 끝낸 단계를 눌러 돌아간다. */
function Steps({ names, step, onGo, label, locale = "ko" }: { names: string[]; step: number; onGo?: (i: number) => void; label: string; locale?: Locale }) {
  const sx = STEPS_TEXT[locale];
  return (
    <ol aria-label={label} className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
      {names.map((n, i) => (
        <li key={n} aria-current={i === step ? "step" : undefined} className={i === step ? "font-bold text-accent" : "text-ink-muted"}>
          {i < step && onGo ? (
            <button type="button" className="font-semibold text-accent underline underline-offset-2" onClick={() => onGo(i)}>
              ✓ {i + 1} {n}
              <span className="sr-only">{sx.doneBack}</span>
            </button>
          ) : (
            <>
              {i < step ? "✓ " : ""}
              {i + 1} {n}
              {i < step && <span className="sr-only">{sx.done}</span>}
            </>
          )}
        </li>
      ))}
    </ol>
  );
}

const WIZARD_TEXT = {
  ko: {
    how: "받는 방법",
    time: "받는 시간",
    store: "매장 고르기",
    check: "확인",
    delivery: "택배",
    pickup: "매장 수령",
    times: { am: "오전", pm: "오후", eve: "저녁" },
    stores: { gangnam: "강남점", hongdae: "홍대점" },
    titles: ["어떻게 받을까요?", "언제 받을까요?", "어느 매장에서 받을까요?", "고른 내용을 확인해 주세요"],
    steps: "신청 단계",
    done: "신청했어요 — 체험이라 아무 데도 보내지 않았어요.",
    progress: (n: number) => <>배송 신청 · 질문 {n}/3</>,
    change: "바꾸기",
    back: "이전",
    next: (s: string) => `다음: ${s}`,
    nextCheck: "다음: 확인",
    submit: "신청하기",
  },
  en: {
    how: "How to receive",
    time: "Delivery time",
    store: "Choose a store",
    check: "Check",
    delivery: "Delivery",
    pickup: "Store pickup",
    times: { am: "Morning", pm: "Afternoon", eve: "Evening" },
    stores: { gangnam: "Gangnam store", hongdae: "Hongdae store" },
    titles: ["How do you want to receive it?", "When should it arrive?", "Which store will you pick it up from?", "Check your choices"],
    steps: "Request steps",
    done: "Request submitted — it's a demo, so nothing was sent anywhere.",
    progress: (n: number) => <>Delivery request · Question {n}/3</>,
    change: "Change",
    back: "Back",
    next: (s: string) => `Next: ${s.charAt(0).toLowerCase()}${s.slice(1)}`,
    nextCheck: "Next: check",
    submit: "Submit request",
  },
};

/** 위저드: 1단계 답에 따라 2단계가 바뀌고, 다음 버튼에 다음 할 일을 쓴다. 단계를 옮기면 그 질문으로 초점. */
export function Wizard({ locale = "ko" }: { locale?: Locale }) {
  const x = WIZARD_TEXT[locale];
  const id = useId();
  const [step, setStep] = useState(0);
  const [how, setHow] = useState<"delivery" | "pickup">("delivery");
  const [time, setTime] = useState<"am" | "pm" | "eve">("am");
  const [store, setStore] = useState<"gangnam" | "hongdae">("gangnam");
  const [msg, setMsg] = useState("");
  const h = useRef<HTMLHeadingElement>(null);
  const focusRef = useFocusAfter();
  const second = how === "delivery" ? x.time : x.store;
  const names = [x.how, second, x.check];
  const howText = how === "delivery" ? x.delivery : x.pickup;
  const secondText = how === "delivery" ? x.times[time] : x.stores[store];
  const go = (n: number) => {
    setStep(n);
    setMsg("");
    focusRef.current = () => h.current;
  };
  const title = [x.titles[0], how === "delivery" ? x.titles[1] : x.titles[2], x.titles[3]][step];

  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Steps names={names} step={step} label={x.steps} locale={locale} />
      <form
        className={screen}
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 2) go(step + 1);
          else setMsg(x.done);
        }}
      >
        <p className="text-xs text-ink-muted">{x.progress(step + 1)}</p>
        <fieldset aria-labelledby={`${id}-q`}>
          <h4 id={`${id}-q`} ref={h} tabIndex={-1} className={`${heading} mt-1`}>
            {title}
          </h4>
          {step === 0 && (
            <Radios name={`${id}-how`} value={how} onChange={setHow} options={[["delivery", x.delivery], ["pickup", x.pickup]]} />
          )}
          {step === 1 &&
            (how === "delivery" ? (
              <Radios name={`${id}-time`} value={time} onChange={setTime} options={[["am", x.times.am], ["pm", x.times.pm], ["eve", x.times.eve]]} />
            ) : (
              <Radios name={`${id}-store`} value={store} onChange={setStore} options={[["gangnam", x.stores.gangnam], ["hongdae", x.stores.hongdae]]} />
            ))}
          {step === 2 && (
            <dl className="mt-2 space-y-1 text-sm">
              {[
                [x.how, howText, 0],
                [second, secondText, 1],
              ].map(([k, v, s]) => (
                <div key={k as string} className="flex flex-wrap items-baseline gap-x-2">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                  <dd>
                    <button type="button" className="text-xs font-semibold text-accent underline underline-offset-2" onClick={() => go(s as number)}>
                      {x.change}<span className="sr-only"> {k}</span>
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </fieldset>
        <div className="mt-3 flex flex-wrap gap-2">
          {step > 0 && (
            <button type="button" className={secondaryBtn} onClick={() => go(step - 1)}>
              {x.back}
            </button>
          )}
          <button type="submit" className={primaryBtn}>
            {step === 0 ? x.next(second) : step === 1 ? x.nextCheck : x.submit}
          </button>
        </div>
      </form>
      <Status msg={msg} />
    </div>
  );
}

const SHIP = { normal: { fee: 3000 }, fast: { fee: 5000 } };
const ITEMS_TOTAL = 24000;
const CHECKOUT_TEXT = {
  ko: {
    price: won,
    ship: { normal: "일반 배송", fast: "빠른 배송" },
    pay: { card: "카드", bank: "계좌이체" },
    backToReview: "검토로 돌아가기",
    toPay: "결제로 계속",
    toReview: "검토로 계속",
    brand: "모아",
    logoOnly: "· 체크아웃 중에는 사이트 메뉴 없이 로고만",
    steps: ["배송", "결제", "검토"],
    stepsLabel: "주문 단계",
    summary: "주문 요약",
    items: "상품 2개",
    fee: "배송비",
    total: "결제 금액",
    ordered: (total: string) => `주문했어요(${total}) — 체험이라 결제하지 않았어요.`,
    titles: ["배송 방법", "결제 방법", "주문 검토"],
    normal: (fee: string) => `일반 배송 · ${fee} · 2~3일`,
    fast: (fee: string) => `빠른 배송 · ${fee} · 내일`,
    noCard: "체험이라 카드 번호를 받지 않아요.",
    edit: "고치기",
    place: (total: string) => `주문하기 · ${total}`,
  },
  en: {
    price: dollars,
    ship: { normal: "Standard shipping", fast: "Express shipping" },
    pay: { card: "Card", bank: "Bank transfer" },
    backToReview: "Back to review",
    toPay: "Continue to payment",
    toReview: "Continue to review",
    brand: "Moa",
    logoOnly: "· during checkout, just the logo with no site menu",
    steps: ["Shipping", "Payment", "Review"],
    stepsLabel: "Order steps",
    summary: "Order summary",
    items: "2 items",
    fee: "Shipping",
    total: "Total",
    ordered: (total: string) => `Order placed (${total}) — it's a demo, so nothing was charged.`,
    titles: ["Shipping method", "Payment method", "Review your order"],
    normal: (fee: string) => `Standard shipping · ${fee} · 2–3 days`,
    fast: (fee: string) => `Express shipping · ${fee} · tomorrow`,
    noCard: "It's a demo, so no card number is collected.",
    edit: "Edit",
    place: (total: string) => `Place order · ${total}`,
  },
};

/** 체크아웃 흐름: 배송 → 결제 → 검토. 지난 단계는 눌러 돌아가고, 검토에서 고치면 '검토로 돌아가기'. 주문 요약은 늘 위에. */
export function CheckoutFlow({ locale = "ko" }: { locale?: Locale }) {
  const tx = CHECKOUT_TEXT[locale];
  const id = useId();
  const [step, setStep] = useState(0);
  const [ship, setShip] = useState<keyof typeof SHIP>("normal");
  const [pay, setPay] = useState<"card" | "bank">("card");
  const [back, setBack] = useState(false);
  const [msg, setMsg] = useState("");
  const h = useRef<HTMLHeadingElement>(null);
  const focusRef = useFocusAfter();
  const total = ITEMS_TOTAL + SHIP[ship].fee;
  const go = (n: number) => {
    setBack(step === 2 && n < 2);
    setStep(n);
    setMsg("");
    focusRef.current = () => h.current;
  };
  const next = back ? tx.backToReview : step === 0 ? tx.toPay : tx.toReview;

  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <div className={screen}>
        <p className="text-sm font-bold">
          {tx.brand} <span className="text-xs font-normal text-ink-muted">{tx.logoOnly}</span>
        </p>
        <div className="mt-2">
          <Steps names={tx.steps} step={step} onGo={go} label={tx.stepsLabel} locale={locale} />
        </div>
        <dl aria-label={tx.summary} className="mt-2 space-y-0.5 rounded-lg bg-surface p-2 text-xs">
          <div className="flex justify-between">
            <dt>{tx.items}</dt>
            <dd>{tx.price(ITEMS_TOTAL)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>{tx.fee}</dt>
            <dd>{tx.price(SHIP[ship].fee)}</dd>
          </div>
          <div className="flex justify-between text-sm font-bold">
            <dt>{tx.total}</dt>
            <dd>{tx.price(total)}</dd>
          </div>
        </dl>
        <form
          className="mt-3"
          onSubmit={(e) => {
            e.preventDefault();
            if (step < 2) go(back ? 2 : step + 1);
            else setMsg(tx.ordered(tx.price(total)));
          }}
        >
          <fieldset aria-labelledby={`${id}-h`}>
            <h4 id={`${id}-h`} ref={h} tabIndex={-1} className={heading}>
              {tx.titles[step]}
            </h4>
            {step === 0 && (
              <Radios
                name={`${id}-ship`}
                value={ship}
                onChange={setShip}
                options={[
                  ["normal", tx.normal(tx.price(SHIP.normal.fee))],
                  ["fast", tx.fast(tx.price(SHIP.fast.fee))],
                ]}
              />
            )}
            {step === 1 && (
              <>
                <Radios name={`${id}-pay`} value={pay} onChange={setPay} options={[["card", tx.pay.card], ["bank", tx.pay.bank]]} />
                <p className="mt-1 text-xs text-ink-muted">{tx.noCard}</p>
              </>
            )}
            {step === 2 && (
              <dl className="mt-2 space-y-1 text-sm">
                {(
                  [
                    [tx.steps[0], tx.ship[ship], 0],
                    [tx.steps[1], tx.pay[pay], 1],
                  ] as const
                ).map(([k, v, s]) => (
                  <div key={k} className="flex flex-wrap items-baseline gap-x-2">
                    <dt className="text-ink-muted">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                    <dd>
                      <button type="button" className="text-xs font-semibold text-accent underline underline-offset-2" onClick={() => go(s)}>
                        {tx.edit}<span className="sr-only"> {k}</span>
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </fieldset>
          <button type="submit" className={`${primaryBtn} mt-3 w-full`}>
            {step === 2 ? tx.place(tx.price(total)) : next}
          </button>
        </form>
      </div>
      <Status msg={msg} />
    </div>
  );
}

/** 게스트 체크아웃: 비회원 주문이 맨 위 주 버튼, 계정 만들기는 주문이 끝난 뒤 선택으로. */
const GUEST_TEXT = {
  ko: {
    how: "어떻게 주문할까요?",
    guest: "비회원으로 주문하기",
    noSignup: "가입하지 않아도 돼요. 계정은 주문 뒤에 원하면 만들 수 있어요.",
    or: "또는",
    signInMsg: "로그인 화면으로 가요 — 체험이라 이동하지 않아요.",
    signIn: "로그인하고 주문하기",
    title: "비회원 주문",
    to: "받는 곳",
    address: "예시 주소(체험)",
    total: "결제 금액",
    price: won(27000),
    noData: "체험이라 이름·주소·카드 번호를 받지 않아요.",
    place: "주문하기",
    done: "주문했어요",
    orderNo: "주문 번호",
    example: "(예시)",
    suggest: "다음엔 더 빨리 주문하도록 계정을 만들어 볼까요? 방금 주문도 계정에 담겨요.",
    createMsg: "계정 만들기 화면으로 가요 — 방금 주문을 계정에 옮겨요. 체험이라 계정을 만들지 않았어요.",
    create: "계정 만들기(선택)",
    restart: "체험 처음으로",
  },
  en: {
    how: "How would you like to check out?",
    guest: "Check out as guest",
    noSignup: "You don't have to sign up. You can create an account after ordering if you like.",
    or: "or",
    signInMsg: "Going to the sign-in screen — it's a demo, so nothing opens.",
    signIn: "Sign in and check out",
    title: "Guest checkout",
    to: "Ship to",
    address: "Sample address (demo)",
    total: "Total",
    price: dollars(27000),
    noData: "It's a demo, so no name, address, or card number is collected.",
    place: "Place order",
    done: "Order placed",
    orderNo: "Order number",
    example: " (example)",
    suggest: "Want to create an account so ordering is faster next time? This order will be saved to it too.",
    createMsg: "Going to the create-account screen — this order moves into the account. It's a demo, so no account was created.",
    create: "Create account (optional)",
    restart: "Restart the demo",
  },
};

export function GuestCheckout({ locale = "ko" }: { locale?: Locale }) {
  const tx = GUEST_TEXT[locale];
  const [view, setView] = useState<"choose" | "order" | "done">("choose");
  const [msg, setMsg] = useState("");
  const h = useRef<HTMLHeadingElement>(null);
  const focusRef = useFocusAfter();
  const go = (v: typeof view) => {
    setView(v);
    setMsg("");
    focusRef.current = () => h.current;
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        {view === "choose" && (
          <>
            <h4 ref={h} tabIndex={-1} className={heading}>
              {tx.how}
            </h4>
            <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={() => go("order")}>
              {tx.guest}
            </button>
            <p className="mt-1 text-xs text-ink-muted">{tx.noSignup}</p>
            <p aria-hidden="true" className="my-2 text-center text-xs text-ink-muted">
              {tx.or}
            </p>
            <button type="button" className={`${secondaryBtn} w-full`} onClick={() => setMsg(tx.signInMsg)}>
              {tx.signIn}
            </button>
          </>
        )}
        {view === "order" && (
          <>
            <h4 ref={h} tabIndex={-1} className={heading}>
              {tx.title}
            </h4>
            <dl className="mt-2 space-y-0.5 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-ink-muted">{tx.to}</dt>
                <dd>{tx.address}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-ink-muted">{tx.total}</dt>
                <dd className="font-bold">{tx.price}</dd>
              </div>
            </dl>
            <p className="mt-1 text-xs text-ink-muted">{tx.noData}</p>
            <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={() => go("done")}>
              {tx.place}
            </button>
          </>
        )}
        {view === "done" && (
          <>
            <h4 ref={h} tabIndex={-1} className={heading}>
              {tx.done}
            </h4>
            <p className="mt-1 text-sm">
              {tx.orderNo} <strong>MOA-1024</strong>
              {tx.example}
            </p>
            <div className="mt-2 rounded-lg bg-surface p-2">
              <p className="text-sm">{tx.suggest}</p>
              <button
                type="button"
                className={`${secondaryBtn} mt-2`}
                onClick={() => setMsg(tx.createMsg)}
              >
                {tx.create}
              </button>
            </div>
            <button type="button" className="mt-2 text-sm font-semibold text-accent underline underline-offset-2" onClick={() => go("choose")}>
              {tx.restart}
            </button>
          </>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}

const TUMBLERS = [
  { name: "모아 텀블러", size: "350", color: "검정", stock: true },
  { name: "모아 텀블러", size: "500", color: "검정", stock: true },
  { name: "모아 텀블러", size: "350", color: "흰색", stock: false },
  { name: "모아 텀블러", size: "500", color: "흰색", stock: true },
  { name: "모아 텀블러", size: "350", color: "파랑", stock: true },
  { name: "모아 텀블러", size: "500", color: "파랑", stock: false },
  { name: "캠핑 머그", size: "350", color: "검정", stock: false },
  { name: "캠핑 머그", size: "500", color: "흰색", stock: true },
];
const FACETS: { legend: string; keys: [string, string][] }[] = [
  { legend: "색", keys: [["color:검정", "검정"], ["color:흰색", "흰색"], ["color:파랑", "파랑"]] },
  { legend: "용량", keys: [["size:350", "350ml"], ["size:500", "500ml"]] },
  { legend: "재고", keys: [["stock", "재고 있음"]] },
];
// 상품·필터 값(키)은 한국어 그대로 두고, 화면에 보이는 이름만 언어별로 바꾼다
const FACETS_EN: typeof FACETS = [
  { legend: "Color", keys: [["color:검정", "Black"], ["color:흰색", "White"], ["color:파랑", "Blue"]] },
  { legend: "Size", keys: [["size:350", "350ml"], ["size:500", "500ml"]] },
  { legend: "Availability", keys: [["stock", "In stock"]] },
];
const same = (s: string) => s;
const FILTER_TEXT = {
  ko: {
    facets: FACETS,
    name: same,
    color: same,
    legend: "적용",
    instant: "바로",
    batch: "버튼으로 한 번에",
    filter: "필터",
    appliedN: (n: number) => ` · ${n}개 적용`,
    resultsPre: "결과 ",
    resultsPost: () => "개",
    apply: "필터 적용",
    chips: "적용한 필터",
    clear: (label: string) => `${label} 필터 지우기`,
    clearAll: "모두 지우기",
    list: "텀블러 목록",
    soldOut: " · 품절",
    none: "맞는 상품이 없어요. 필터를 지워 보세요.",
  },
  en: {
    facets: FACETS_EN,
    name: (s: string) => ({ "모아 텀블러": "Moa Tumbler", "캠핑 머그": "Camping Mug" })[s] ?? s,
    color: (s: string) => ({ 검정: "Black", 흰색: "White", 파랑: "Blue" })[s] ?? s,
    legend: "Apply",
    instant: "Instantly",
    batch: "All at once with a button",
    filter: "Filters",
    appliedN: (n: number) => ` · ${n} applied`,
    resultsPre: "",
    resultsPost: (n: number) => (n === 1 ? " result" : " results"),
    apply: "Apply filters",
    chips: "Applied filters",
    clear: (label: string) => `Clear ${label} filter`,
    clearAll: "Clear all",
    list: "Tumbler list",
    soldOut: " · Sold out",
    none: "No matching products. Try clearing some filters.",
  },
};

/** 같은 분류 안은 하나라도 맞으면(또는), 분류끼리는 모두 맞아야(그리고) 남긴다. */
export function applyFilters(items: typeof TUMBLERS, on: string[]) {
  const pick = (p: string) => on.filter((k) => k.startsWith(p)).map((k) => k.slice(p.length));
  const colors = pick("color:");
  const sizes = pick("size:");
  return items.filter(
    (t) => (!colors.length || colors.includes(t.color)) && (!sizes.length || sizes.includes(t.size)) && (!on.includes("stock") || t.stock),
  );
}

/** 필터 패널: 바로 적용 / '필터 적용' 버튼으로 한 번에. 적용한 필터는 칩으로, 결과 수를 알린다. */
export function FilterPanel({ locale = "ko" }: { locale?: Locale }) {
  const tx = FILTER_TEXT[locale];
  const facetLabel = Object.fromEntries(tx.facets.flatMap((f) => f.keys));
  const id = useId();
  const [mode, setMode] = useState<"instant" | "batch">("instant");
  const [open, setOpen] = useState(false);
  const [applied, setApplied] = useState<string[]>([]);
  const [draft, setDraft] = useState<string[]>([]);
  const chips = useRef<HTMLUListElement>(null);
  const toggleBtn = useRef<HTMLButtonElement>(null);
  const focusRef = useFocusAfter();
  const shown = applyFilters(TUMBLERS, applied);
  const editing = mode === "batch" ? draft : applied;
  const order = FACETS.flatMap((f) => f.keys.map(([k]) => k));
  const sorted = (keys: string[]) => order.filter((k) => keys.includes(k));

  const flip = (k: string) => {
    const next = editing.includes(k) ? editing.filter((x) => x !== k) : [...editing, k];
    if (mode === "batch") setDraft(next);
    else setApplied(sorted(next));
  };
  const remove = (k: string, i: number) => {
    const next = applied.filter((x) => x !== k);
    setApplied(next);
    setDraft(next);
    focusRef.current = () => chips.current?.querySelectorAll("button")[Math.min(i, next.length - 1)] ?? toggleBtn.current;
  };

  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg
        legend={tx.legend}
        value={mode}
        onChange={(m) => {
          setMode(m);
          setDraft(applied);
        }}
        options={[
          ["instant", tx.instant],
          ["batch", tx.batch],
        ]}
      />
      <div className={screen}>
        <div className="flex items-center justify-between gap-2">
          <button
            ref={toggleBtn}
            type="button"
            aria-expanded={open}
            aria-controls={`${id}-p`}
            className={secondaryBtn}
            onClick={() => {
              setOpen(!open);
              setDraft(applied);
            }}
          >
            {tx.filter}{applied.length ? tx.appliedN(applied.length) : ""}
          </button>
          <p role="status" className="text-sm font-semibold">
            {tx.resultsPre}{shown.length}{tx.resultsPost(shown.length)}
          </p>
        </div>
        <div id={`${id}-p`} hidden={!open} className="mt-2 space-y-2 rounded-lg bg-surface p-2">
          {tx.facets.map((f) => (
            <fieldset key={f.legend}>
              <legend className="text-xs font-bold text-ink-muted">{f.legend}</legend>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                {f.keys.map(([k, label]) => (
                  <label key={k} className={radioRow}>
                    <input type="checkbox" checked={editing.includes(k)} onChange={() => flip(k)} className="size-4 accent-accent" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          {mode === "batch" && (
            <button type="button" className={`${primaryBtn} w-full`} onClick={() => setApplied(sorted(draft))}>
              {tx.apply}
            </button>
          )}
        </div>
        {applied.length > 0 && (
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <ul ref={chips} aria-label={tx.chips} className="flex flex-wrap gap-1.5">
              {applied.map((k, i) => (
                <li key={k}>
                  <button
                    type="button"
                    aria-label={tx.clear(facetLabel[k])}
                    className="h-8 rounded-full bg-accent-soft px-3 text-xs font-semibold text-ink"
                    onClick={() => remove(k, i)}
                  >
                    {facetLabel[k]} ×
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="text-xs font-semibold text-accent underline underline-offset-2"
              onClick={() => {
                setApplied([]);
                setDraft([]);
                focusRef.current = () => toggleBtn.current;
              }}
            >
              {tx.clearAll}
            </button>
          </div>
        )}
        <ul aria-label={tx.list} className="mt-2 divide-y divide-line text-sm">
          {shown.map((t) => (
            <li key={t.name + t.size + t.color} className="py-1.5">
              {tx.name(t.name)} {t.size}ml · {tx.color(t.color)}
              {!t.stock && <span className="text-ink-muted">{tx.soldOut}</span>}
            </li>
          ))}
          {!shown.length && <li className="py-1.5 text-ink-muted">{tx.none}</li>}
        </ul>
      </div>
    </div>
  );
}

const LM_TOTAL = 20;
const LM_PER = 6;

const LOAD_MORE_TEXT = {
  ko: {
    loading: "불러오는 중…",
    loaded: (added: number, next: number, total: number) => `${added}개를 더 불러왔어요. ${next === total ? `${total}개를 모두 봤어요.` : `${total}개 중 ${next}개.`}`,
    list: "상품 목록",
    item: (n: number) => `상품 ${n}`,
    showing: (count: number, total: number) => `${total}개 중 ${count}개 보는 중`,
    all: (total: number) => `${total}개를 모두 봤어요.`,
    more: "더 보기",
  },
  en: {
    loading: "Loading…",
    loaded: (added: number, next: number, total: number) => `Loaded ${added} more. ${next === total ? `You've seen all ${total}.` : `${next} of ${total}.`}`,
    list: "Products",
    item: (n: number) => `Product ${n}`,
    showing: (count: number, total: number) => `Showing ${count} of ${total}`,
    all: (total: number) => `You've seen all ${total}.`,
    more: "Load more",
  },
};

/** 더 보기: 눌러야 다음 묶음이 붙는다. 전체·본 수를 보이고, 다 보면 버튼을 없앤다. 새로 붙은 첫 항목으로 초점. */
export function LoadMore({ locale = "ko" }: { locale?: Locale }) {
  const tx = LOAD_MORE_TEXT[locale];
  const [count, setCount] = useState(LM_PER);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const focusRef = useFocusAfter();
  useEffect(() => () => clearTimeout(timer.current), []);

  const more = () => {
    if (loading) return;
    setLoading(true);
    setMsg(tx.loading);
    timer.current = setTimeout(() => {
      const next = Math.min(LM_TOTAL, count + LM_PER);
      setCount(next);
      setLoading(false);
      setMsg(tx.loaded(next - count, next, LM_TOTAL));
      focusRef.current = () => list.current?.querySelectorAll("li")[count] as HTMLElement | undefined;
    }, 400);
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <ul ref={list} aria-label={tx.list} aria-busy={loading} className="grid grid-cols-2 gap-2">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} tabIndex={-1} className="rounded-lg bg-plate p-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <div aria-hidden="true" className="mb-1 h-8 rounded bg-accent-soft" />
            {tx.item(i + 1)}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-center text-sm text-ink-muted">
        {count < LM_TOTAL ? tx.showing(count, LM_TOTAL) : tx.all(LM_TOTAL)}
      </p>
      {count < LM_TOTAL && (
        <button type="button" className={`${secondaryBtn} mt-2 w-full`} onClick={more}>
          {loading ? tx.loading : tx.more}
        </button>
      )}
      <Status msg={msg} />
    </div>
  );
}

const DISCLOSURE_TEXT = {
  ko: {
    scale: "배율",
    fit: "쪽에 맞추기",
    duplex: "양면 인쇄",
    reverse: "거꾸로 인쇄",
    view: "보기",
    progressive: "점진적 공개",
    all: "모두 한 화면",
    print: "인쇄",
    copies: "매수",
    range: "범위",
    rangeAll: "전체",
    rangeCurrent: "지금 쪽",
    toggle: "고급 설정: 배율·양면·거꾸로",
    changed: (n: number) => ` · 바꾼 설정 ${n}개`,
    advanced: "고급 설정",
    printed: (n: number) => `${n}부 인쇄했어요 — 체험이라 아무것도 인쇄하지 않았어요.`,
  },
  en: {
    scale: "Scale",
    fit: "Fit to page",
    duplex: "Print on both sides",
    reverse: "Print in reverse order",
    view: "View",
    progressive: "Progressive disclosure",
    all: "All on one screen",
    print: "Print",
    copies: "Copies",
    range: "Pages",
    rangeAll: "All",
    rangeCurrent: "Current page",
    toggle: "Advanced: scale, two-sided, reverse order",
    changed: (n: number) => ` · ${n} ${n === 1 ? "setting" : "settings"} changed`,
    advanced: "Advanced settings",
    printed: (n: number) => `Printed ${n} ${n === 1 ? "copy" : "copies"} — it's a demo, so nothing was actually printed.`,
  },
};

/** 점진적 공개: 자주 쓰는 설정만 먼저, '고급 설정'은 펼쳐야 보인다. 바꾼 채 접으면 버튼에 바꾼 수. */
export function ProgressiveDisclosure({ locale = "ko" }: { locale?: Locale }) {
  const tx = DISCLOSURE_TEXT[locale];
  const id = useId();
  const [mode, setMode] = useState<"progressive" | "all">("progressive");
  const [open, setOpen] = useState(false);
  const [copies, setCopies] = useState(1);
  const [scale, setScale] = useState("100");
  const [duplex, setDuplex] = useState(false);
  const [reverse, setReverse] = useState(false);
  const [msg, setMsg] = useState("");
  const changed = Number(scale !== "100") + Number(duplex) + Number(reverse);
  const field = "h-10 min-w-0 rounded-xl border border-line bg-surface px-3 text-sm";
  const advanced = (
    <div id={`${id}-adv`} className="space-y-2 rounded-lg bg-surface p-2">
      <label className="flex items-center justify-between gap-2 text-sm">
        {tx.scale}
        <select value={scale} onChange={(e) => setScale(e.target.value)} className={field}>
          <option value="100">100%</option>
          <option value="fit">{tx.fit}</option>
        </select>
      </label>
      <label className={radioRow}>
        <input type="checkbox" checked={duplex} onChange={(e) => setDuplex(e.target.checked)} className="size-4 accent-accent" />
        {tx.duplex}
      </label>
      <label className={radioRow}>
        <input type="checkbox" checked={reverse} onChange={(e) => setReverse(e.target.checked)} className="size-4 accent-accent" />
        {tx.reverse}
      </label>
    </div>
  );

  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg
        legend={tx.view}
        value={mode}
        onChange={setMode}
        options={[
          ["progressive", tx.progressive],
          ["all", tx.all],
        ]}
      />
      <div className={`${screen} space-y-2`}>
        <h4 className={heading}>{tx.print}</h4>
        <label className="flex items-center justify-between gap-2 text-sm">
          {tx.copies}
          <input type="number" min={1} max={99} value={copies} onChange={(e) => setCopies(Number(e.target.value) || 1)} className={`${field} w-20`} />
        </label>
        <label className="flex items-center justify-between gap-2 text-sm">
          {tx.range}
          <select className={field} defaultValue="all">
            <option value="all">{tx.rangeAll}</option>
            <option value="current">{tx.rangeCurrent}</option>
          </select>
        </label>
        {mode === "progressive" ? (
          <>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={open ? `${id}-adv` : undefined}
              className="text-left text-sm font-semibold text-accent underline underline-offset-2"
              onClick={() => setOpen(!open)}
            >
              {open ? "▾" : "▸"} {tx.toggle}
              {!open && changed > 0 && <span className="text-ink-muted no-underline">{tx.changed(changed)}</span>}
            </button>
            {open && advanced}
          </>
        ) : (
          <>
            <p className="text-xs font-bold text-ink-muted">{tx.advanced}</p>
            {advanced}
          </>
        )}
        <button type="button" className={`${primaryBtn} w-full`} onClick={() => setMsg(tx.printed(copies))}>
          {tx.print}
        </button>
      </div>
      <Status msg={msg} />
    </div>
  );
}

const UNDO_TEXT = {
  ko: {
    notes: ["장보기", "치과 예약", "책 반납", "운동"],
    redone: (n: string) => `‘${n}’을(를) 다시 지웠어요.`,
    removed: (n: string) => `‘${n}’을(를) 지웠어요. 실행 취소할 수 있어요.`,
    restored: (n: string) => `‘${n}’을(를) 되살렸어요.`,
    toolbar: "편집",
    undo: "↶ 실행 취소",
    redo: "↷ 다시 실행",
    what: (n: string) => `: ‘${n}’ 지우기`,
    list: "메모",
    delLabel: (n: string) => `${n} 지우기`,
    del: "지우기",
    empty: "메모가 없어요.",
    hint: "이 영역 안에서 Ctrl+Z(⌘Z)로 실행 취소, Shift를 함께 누르면 다시 실행.",
  },
  en: {
    notes: ["Groceries", "Dentist appointment", "Return library book", "Workout"],
    redone: (n: string) => `Deleted “${n}” again.`,
    removed: (n: string) => `Deleted “${n}”. You can undo it.`,
    restored: (n: string) => `Restored “${n}”.`,
    toolbar: "Edit",
    undo: "↶ Undo",
    redo: "↷ Redo",
    what: (n: string) => `: delete “${n}”`,
    list: "Notes",
    delLabel: (n: string) => `Delete ${n}`,
    del: "Delete",
    empty: "No notes.",
    hint: "Inside this area, Ctrl+Z (⌘Z) undoes; add Shift to redo.",
  },
};
type Removed = { name: string; index: number };

/** 실행 취소: 지우면 바로 사라지고, 무엇을 되돌릴지 이름이 붙은 버튼·Ctrl+Z(⌘Z)로 여러 번 되돌린다. 되살린 항목을 잠깐 강조. */
export function Undo({ locale = "ko" }: { locale?: Locale }) {
  const tx = UNDO_TEXT[locale];
  const [items, setItems] = useState(tx.notes);
  const [past, setPast] = useState<Removed[]>([]);
  const [future, setFuture] = useState<Removed[]>([]);
  const [lit, setLit] = useState("");
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const undoBtn = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const focusRef = useFocusAfter();
  useEffect(() => () => clearTimeout(timer.current), []);
  const btnAt = (i: number) => box.current?.querySelectorAll<HTMLButtonElement>("[data-del]")[i];

  const remove = (index: number, redo = false) => {
    const name = items[index];
    const next = items.filter((_, i) => i !== index);
    setItems(next);
    setPast([...past, { name, index }]);
    if (!redo) setFuture([]);
    setLit("");
    setMsg(redo ? tx.redone(name) : tx.removed(name));
    focusRef.current = () => (next.length ? btnAt(Math.min(index, next.length - 1)) : undoBtn.current);
  };
  const undo = () => {
    const last = past.at(-1);
    if (!last) return;
    const next = [...items];
    next.splice(last.index, 0, last.name);
    setItems(next);
    setPast(past.slice(0, -1));
    setFuture([...future, last]);
    setLit(last.name);
    setMsg(tx.restored(last.name));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLit(""), 1500);
    focusRef.current = () => btnAt(last.index);
  };
  const redo = () => {
    const last = future.at(-1);
    if (!last) return;
    setFuture(future.slice(0, -1));
    remove(last.index, true);
  };
  const lastPast = past.at(-1);
  const lastFuture = future.at(-1);

  return (
    <div
      ref={box}
      className={`${panel} mx-auto max-w-md space-y-3`}
      onKeyDown={(e) => {
        if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "z") return;
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      }}
    >
      <div role="toolbar" aria-label={tx.toolbar} className="flex flex-wrap gap-2">
        <button ref={undoBtn} type="button" className={secondaryBtn} disabled={!lastPast} aria-keyshortcuts="Control+Z Meta+Z" onClick={undo}>
          {tx.undo}{lastPast ? tx.what(lastPast.name) : ""}
        </button>
        <button type="button" className={secondaryBtn} disabled={!lastFuture} aria-keyshortcuts="Control+Shift+Z Meta+Shift+Z" onClick={redo}>
          {tx.redo}{lastFuture ? tx.what(lastFuture.name) : ""}
        </button>
      </div>
      <ul aria-label={tx.list} className={`${screen} divide-y divide-line`}>
        {items.map((n, i) => (
          <li key={n} className={`flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm ${lit === n ? "bg-accent-soft" : ""}`}>
            {n}
            <button data-del type="button" aria-label={tx.delLabel(n)} className="h-8 rounded-lg px-2 text-xs font-semibold text-ink-muted hover:bg-surface" onClick={() => remove(i)}>
              {tx.del}
            </button>
          </li>
        ))}
        {!items.length && <li className="px-2 py-1.5 text-sm text-ink-muted">{tx.empty}</li>}
      </ul>
      <p className="text-xs text-ink-muted">{tx.hint}</p>
      <Status msg={msg} />
    </div>
  );
}

const MUG_PRICE = 18000;

function CartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2" />
      <circle cx="9" cy="19" r="1.4" />
      <circle cx="17" cy="19" r="1.4" />
    </svg>
  );
}

/** 장바구니 담기 확인: 배지 수·소계가 바뀌고, 저절로 사라지지 않는 확인 영역에 담은 상품과 다음 길. 담기 버튼은 '하나 더 담기'로. */
const ADDED_TEXT = {
  ko: {
    price: won,
    colors: { black: "검정", white: "흰색" },
    brand: "모아",
    cartLabel: (n: number, sum: string) => `장바구니 ${n}개, ${sum}`,
    cartMsg: "장바구니 화면으로 가요 — 체험이라 이동하지 않아요.",
    product: "모아 텀블러 350ml",
    color: "색",
    addedMsg: (color: string, n: number) => `‘모아 텀블러 350ml · ${color}’을(를) 장바구니에 담았어요. 장바구니 ${n}개.`,
    another: "하나 더 담기",
    add: "장바구니 담기",
    inCart: (n: number) => `장바구니에 ${n}개 있어요`,
    added: "✓ 장바구니에 담았어요",
    close: "담기 확인 닫기",
    line: (color: string, price: string) => `색: ${color} · 수량 1 · ${price}`,
    view: "장바구니 보기",
    checkoutMsg: "주문 화면으로 가요 — 체험이라 이동하지 않아요.",
    checkout: "주문하기",
    keep: "쇼핑 계속",
  },
  en: {
    price: dollars,
    colors: { black: "Black", white: "White" },
    brand: "Moa",
    cartLabel: (n: number, sum: string) => `Cart: ${n} ${n === 1 ? "item" : "items"}, ${sum}`,
    cartMsg: "Going to the cart screen — it's a demo, so nothing opens.",
    product: "Moa Tumbler 350ml",
    color: "Color",
    addedMsg: (color: string, n: number) => `Added ‘Moa Tumbler 350ml · ${color}’ to your cart. ${n} in your cart.`,
    another: "Add another",
    add: "Add to cart",
    inCart: (n: number) => `You have ${n} in your cart`,
    added: "✓ Added to your cart",
    close: "Close the added-to-cart confirmation",
    line: (color: string, price: string) => `Color: ${color} · Qty 1 · ${price}`,
    view: "View cart",
    checkoutMsg: "Going to the checkout screen — it's a demo, so nothing opens.",
    checkout: "Check out",
    keep: "Continue shopping",
  },
};

export function AddedToCart({ locale = "ko" }: { locale?: Locale }) {
  const tx = ADDED_TEXT[locale];
  const id = useId();
  const [color, setColor] = useState<"black" | "white">("black");
  const [count, setCount] = useState(0);
  const [added, setAdded] = useState<"black" | "white" | null>(null);
  const [msg, setMsg] = useState("");
  const addBtn = useRef<HTMLButtonElement>(null);
  const h = useRef<HTMLHeadingElement>(null);
  const focusRef = useFocusAfter();
  const close = () => {
    setAdded(null);
    focusRef.current = () => addBtn.current;
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        <div className="flex items-center justify-between gap-2 border-b border-line pb-2">
          <span className="text-sm font-bold">{tx.brand}</span>
          <a
            href="#"
            aria-label={tx.cartLabel(count, tx.price(count * MUG_PRICE))}
            className="flex items-center gap-1.5 text-sm font-semibold"
            onClick={(e) => {
              e.preventDefault();
              setMsg(tx.cartMsg);
            }}
          >
            <span className="relative">
              <CartIcon />
              {count > 0 && (
                <span className="absolute -top-2 -right-2 grid size-4 place-items-center rounded-full bg-accent text-[10px] font-bold text-accent-ink">{count}</span>
              )}
            </span>
            {tx.price(count * MUG_PRICE)}
          </a>
        </div>
        <div className="mt-2 flex gap-3">
          <div aria-hidden="true" className={`size-16 shrink-0 rounded-lg border border-line ${color === "black" ? "bg-[#26262a]" : "bg-white"}`} />
          <div className="min-w-0">
            <h4 className="font-bold">{tx.product}</h4>
            <p className="text-sm">{tx.price(MUG_PRICE)}</p>
            <fieldset className="mt-1">
              <legend className="sr-only">{tx.color}</legend>
              <div className="flex gap-3">
                {(["black", "white"] as const).map((c) => (
                  <label key={c} className={radioRow}>
                    <input type="radio" name={`${id}-c`} checked={color === c} onChange={() => setColor(c)} className="size-4 accent-accent" />
                    {tx.colors[c]}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <button
            ref={addBtn}
            type="button"
            className={primaryBtn}
            onClick={() => {
              setCount(count + 1);
              setAdded(color);
              setMsg(tx.addedMsg(tx.colors[color], count + 1));
              focusRef.current = () => h.current;
            }}
          >
            {count ? tx.another : tx.add}
          </button>
          {count > 0 && <p className="text-xs font-semibold">{tx.inCart(count)}</p>}
        </div>
        {added && (
          <section
            aria-labelledby={`${id}-ok`}
            className="mt-3 rounded-lg border border-line bg-surface p-3"
            onKeyDown={(e) => {
              if (e.key === "Escape") close();
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <h5 id={`${id}-ok`} ref={h} tabIndex={-1} className={`${heading} text-sm`}>
                {tx.added}
              </h5>
              <button type="button" aria-label={tx.close} className="grid size-8 place-items-center rounded-lg text-ink-muted hover:bg-plate" onClick={close}>
                ×
              </button>
            </div>
            <div className="mt-1 flex items-center gap-2 text-sm">
              <div aria-hidden="true" className={`size-10 shrink-0 rounded border border-line ${added === "black" ? "bg-[#26262a]" : "bg-white"}`} />
              <p className="min-w-0">
                {tx.product}
                <span className="block text-xs text-ink-muted">
                  {tx.line(tx.colors[added], tx.price(MUG_PRICE))}
                </span>
              </p>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button type="button" className={secondaryBtn} onClick={() => setMsg(tx.cartMsg)}>
                {tx.view}
              </button>
              <button type="button" className={primaryBtn} onClick={() => setMsg(tx.checkoutMsg)}>
                {tx.checkout}
              </button>
              <button type="button" className={`${secondaryBtn} col-span-2`} onClick={close}>
                {tx.keep}
              </button>
            </div>
          </section>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}

const TASKS = [{ id: "contact" }, { id: "docs" }, { id: "receive" }] as const;
type TaskState = "done" | "todo" | "doing";

const TASK_LIST_TEXT = {
  ko: {
    names: { contact: "연락처 적기", docs: "서류 고르기", receive: "받는 방법 고르기" } as Record<string, string>,
    states: { done: "완료", todo: "시작 전", doing: "진행 중" },
    title: "주민 신청서",
    count: (n: number) => <>4개 중 {n}개 완료</>,
    tasks: "할 일",
    send: "신청서 보내기",
    cannot: "시작할 수 없음",
    marked: (name: string, s: string, n: number) => `‘${name}’을(를) ${s}(으)로 표시했어요. 4개 중 ${n}개 완료.`,
    demo: "체험이라 실제로 적지 않아요. 이 작업의 질문을 다 넣었다고 쳐요.",
    question: "이 구역을 다 했나요?",
    yes: "예, 다 했어요",
    later: "아니요, 나중에 할게요",
    save: "저장하고 돌아가기",
    sent: "신청서를 보냈어요",
    sentNote: "체험이라 아무 데도 보내지 않았어요.",
    restart: "체험 처음으로",
  },
  en: {
    names: { contact: "Add contact details", docs: "Choose documents", receive: "Choose how to receive" } as Record<string, string>,
    states: { done: "Completed", todo: "Not yet started", doing: "In progress" },
    title: "Resident application",
    count: (n: number) => <>{n} of 4 completed</>,
    tasks: "Tasks",
    send: "Send application",
    cannot: "Cannot start yet",
    marked: (name: string, s: string, n: number) => `Marked ‘${name}’ as ${s.toLowerCase()}. ${n} of 4 completed.`,
    demo: "It's a demo, so you don't actually fill anything in. Assume you've answered all of this task's questions.",
    question: "Have you completed this section?",
    yes: "Yes, I've completed this section",
    later: "No, I'll come back later",
    save: "Save and return",
    sent: "Application sent",
    sentNote: "It's a demo, so nothing was sent anywhere.",
    restart: "Restart demo",
  },
};

/** 작업 목록 화면: 작업마다 상태, 앞 작업을 다 끝내야 '보내기'를 시작할 수 있다. 작업을 저장하고 돌아오면 그 링크로 초점. */
export function TaskListScreen({ locale = "ko" }: { locale?: Locale }) {
  const x = TASK_LIST_TEXT[locale];
  const id = useId();
  const [state, setState] = useState<Record<string, TaskState>>({ contact: "done", docs: "todo", receive: "todo" });
  const [view, setView] = useState<string>("list");
  const [answer, setAnswer] = useState<"yes" | "later" | "">("");
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const focusRef = useFocusAfter();
  const done = TASKS.filter((t) => state[t.id] === "done").length;
  const ready = done === TASKS.length;
  const task = TASKS.find((t) => t.id === view);
  const focusSel = (sel: string) => (focusRef.current = () => box.current?.querySelector<HTMLElement>(sel));
  const open = (v: string) => {
    setView(v);
    setAnswer("");
    setMsg("");
    focusSel("h4");
  };
  const link = "text-sm font-semibold text-accent underline underline-offset-2";

  return (
    <div ref={box} className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        {view === "list" && (
          <>
            <h4 tabIndex={-1} className={heading}>
              {x.title}
            </h4>
            <p className="mt-1 text-sm text-ink-muted">{x.count(done)}</p>
            <ul aria-label={x.tasks} className="mt-2 divide-y divide-line rounded-lg bg-surface">
              {TASKS.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-2 px-2 py-2">
                  <a
                    href="#"
                    data-task={t.id}
                    aria-describedby={`${id}-${t.id}`}
                    className={link}
                    onClick={(e) => {
                      e.preventDefault();
                      open(t.id);
                    }}
                  >
                    {x.names[t.id]}
                  </a>
                  <span id={`${id}-${t.id}`} className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${state[t.id] === "done" ? "bg-accent-soft text-ink" : "bg-plate text-ink"}`}>
                    {x.states[state[t.id]]}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-2 px-2 py-2">
                {ready ? (
                  <a
                    href="#"
                    aria-describedby={`${id}-send`}
                    className={link}
                    onClick={(e) => {
                      e.preventDefault();
                      open("sent");
                    }}
                  >
                    {x.send}
                  </a>
                ) : (
                  <span className="text-sm text-ink-muted">{x.send}</span>
                )}
                <span id={`${id}-send`} className={`shrink-0 text-xs ${ready ? "rounded-full bg-plate px-2 py-0.5 font-semibold text-ink" : "text-ink-muted"}`}>
                  {ready ? x.states.todo : x.cannot}
                </span>
              </li>
            </ul>
          </>
        )}
        {task && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const s: TaskState = answer === "yes" ? "done" : "doing";
              const next = { ...state, [task.id]: s };
              setState(next);
              setView("list");
              const n = TASKS.filter((t) => next[t.id] === "done").length;
              setMsg(x.marked(x.names[task.id], x.states[s], n));
              focusSel(`[data-task="${task.id}"]`);
            }}
          >
            <h4 tabIndex={-1} className={heading}>
              {x.names[task.id]}
            </h4>
            <p className="mt-1 text-xs text-ink-muted">{x.demo}</p>
            <fieldset className="mt-2">
              <legend className="text-sm font-bold">{x.question}</legend>
              <div className="mt-1 space-y-1.5">
                {(
                  [
                    ["yes", x.yes],
                    ["later", x.later],
                  ] as const
                ).map(([v, label]) => (
                  <label key={v} className={radioRow}>
                    <input type="radio" required name={`${id}-done`} checked={answer === v} onChange={() => setAnswer(v)} className="size-4 accent-accent" />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="submit" className={`${primaryBtn} mt-3`}>
              {x.save}
            </button>
          </form>
        )}
        {view === "sent" && (
          <>
            <h4 tabIndex={-1} className={heading}>
              {x.sent}
            </h4>
            <p className="mt-1 text-sm text-ink-muted">{x.sentNote}</p>
            <button
              type="button"
              className={`${secondaryBtn} mt-2`}
              onClick={() => {
                setState({ contact: "done", docs: "todo", receive: "todo" });
                open("list");
              }}
            >
              {x.restart}
            </button>
          </>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}

const PTR_LIMIT = 60;
const PTR_TEXT = {
  ko: {
    fresh: ["새 소식: 회의 시간이 바뀌었어요", "새 소식: 사진이 올라왔어요", "새 소식: 주문이 출발했어요"],
    initial: ["팀 공지: 금요일은 일찍 마쳐요", "모아: 사진 3장이 정리됐어요", "수빈: 내일 봐요"],
    busy: "새로고침 중…",
    loaded: "새 글 1개를 불러왔어요.",
    release: "놓으면 새로고침",
    pull: "당겨서 새로고침",
    inbox: "받은 편지",
    refresh: "↻ 새로고침",
    early: "기준선 전에 놓아서 새로고침하지 않았어요.",
    list: "받은 편지 목록",
    hint: (limit: number) => `목록 위 회색 띠를 아래로 끌었다 놓아 보세요(기준선 ${limit}px). 목록 자체는 평소처럼 스크롤돼요. 키보드는 ‘새로고침’ 버튼.`,
  },
  en: {
    fresh: ["New: the meeting time changed", "New: a photo was posted", "New: your order has shipped"],
    initial: ["Team notice: we finish early on Friday", "Moa: 3 photos were sorted", "Seoyeon: See you tomorrow"],
    busy: "Refreshing…",
    loaded: "Loaded 1 new message.",
    release: "Release to refresh",
    pull: "Pull to refresh",
    inbox: "Inbox",
    refresh: "↻ Refresh",
    early: "Released before the threshold, so it didn't refresh.",
    list: "Inbox messages",
    hint: (limit: number) => `Drag the gray strip above the list down and let go (threshold ${limit}px). The list itself scrolls as usual. On a keyboard, use the ‘Refresh’ button.`,
  },
};

/** 당겨서 새로고침: 목록 위 당김 띠를 아래로 끌어 기준선을 넘겨 놓으면 새로 불러오고, 전에 놓으면 취소. 키보드는 '새로고침' 버튼.
 * 몸짓은 당김 띠에서만 받아(touch-action: none은 띠에만) 목록 자체의 세로 스크롤은 막지 않는다. */
export function PullToRefresh({ locale = "ko" }: { locale?: Locale }) {
  const tx = PTR_TEXT[locale];
  const [items, setItems] = useState(tx.initial.map((text, i) => ({ id: -i - 1, text })));
  const [pull, setPull] = useState(0);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [msg, setMsg] = useState("");
  const start = useRef<number | null>(null);
  const fresh = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const refresh = () => {
    if (busy) return;
    setBusy(true);
    setPull(48);
    setMsg(tx.busy);
    timer.current = setTimeout(() => {
      const id = fresh.current;
      fresh.current += 1;
      setItems((list) => [{ id, text: tx.fresh[id % tx.fresh.length] }, ...list]); // 예시 글은 돌려 쓰지만 id는 늘 새로
      setBusy(false);
      setPull(0);
      setMsg(tx.loaded);
    }, 700);
  };
  const label = busy ? tx.busy : pull >= PTR_LIMIT ? tx.release : tx.pull;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className={screen}>
        <div className="flex items-center justify-between gap-2">
          <h4 className={heading}>{tx.inbox}</h4>
          <button type="button" className={secondaryBtn} onClick={refresh}>
            {tx.refresh}
          </button>
        </div>
        <div className="mt-2 overflow-hidden rounded-lg bg-surface">
          <div
            data-pull-area
            aria-hidden="true"
            className="flex h-6 cursor-grab touch-none items-center justify-center select-none active:cursor-grabbing"
            onPointerDown={(e) => {
              if (busy) return;
              start.current = e.clientY;
              setDragging(true);
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (start.current === null) return;
              setPull(Math.min(100, Math.max(0, (e.clientY - start.current) * 0.5)));
            }}
            onPointerUp={() => {
              if (start.current === null) return;
              start.current = null;
              setDragging(false);
              if (pull >= PTR_LIMIT) refresh();
              else {
                if (pull > 0) setMsg(tx.early);
                setPull(0);
              }
            }}
            onPointerCancel={() => {
              start.current = null;
              setDragging(false);
              setPull(0);
            }}
          >
            <span className="h-1.5 w-10 rounded-full bg-line" />
          </div>
          <div
            aria-hidden="true"
            style={{ height: pull }}
            className={`flex items-center justify-center gap-2 overflow-hidden text-xs font-semibold text-ink-muted ${!dragging ? "transition-[height] duration-200 motion-reduce:transition-none" : ""}`}
          >
            <span
              className={`inline-block size-4 rounded-full border-2 border-accent border-t-transparent ${busy ? "motion-safe:animate-spin" : ""}`}
              style={busy ? undefined : { transform: `rotate(${pull * 3.6}deg)` }}
            />
            {label}
          </div>
          <ul aria-label={tx.list} aria-busy={busy} className="divide-y divide-line">
            {items.map((m) => (
              <li key={m.id} className="px-3 py-2 text-sm">
                {m.text}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-1 text-xs text-ink-muted">{tx.hint(PTR_LIMIT)}</p>
      </div>
      <Status msg={msg} />
    </div>
  );
}

const PERMISSION_TEXT = {
  ko: {
    style: "방식",
    apple: "애플식(버튼 하나)",
    android: "안드로이드식",
    title: "대화방 · 알림",
    status: "답장 알림: ",
    on: "켜짐",
    off: "꺼짐",
    turnedOff: "답장 알림을 껐어요.",
    turnOff: "답장 알림 끄기",
    turnOn: "답장 알림 켜기",
    primeTitle: "팀이 답장하면 알려 드릴까요?",
    primeBody: "알림을 허용하면 팀이 답장할 때 바로 알려 드려요.",
    primeNext: "다음에 기기의 알림 권한 창이 열려요.",
    cont: "계속",
    laterMsg: "알림 없이 계속 써요. 나중에 다시 켤 수 있어요.",
    later: "나중에",
    mock: "시스템 권한 창 모형 — 실제로 묻지 않아요",
    systemTitle: "‘모아’에서 알림을 보내려고 해요",
    deniedMsg: "알림 없이 계속 써요. 설정에서 언제든 켤 수 있어요.",
    deny: "허용 안 함",
    allowedMsg: "답장 알림을 켰어요 — 체험이라 실제 권한을 묻지 않았어요.",
    allow: "허용",
  },
  en: {
    style: "Style",
    apple: "Apple (one button)",
    android: "Android",
    title: "Chat · Notifications",
    status: "Reply notifications: ",
    on: "On",
    off: "Off",
    turnedOff: "Reply notifications turned off.",
    turnOff: "Turn off reply notifications",
    turnOn: "Turn on reply notifications",
    primeTitle: "Get notified when your team replies?",
    primeBody: "Allow notifications and we'll let you know as soon as your team replies.",
    primeNext: "Next, your device's notification permission prompt will open.",
    cont: "Continue",
    laterMsg: "Continuing without notifications. You can turn them on later.",
    later: "Not now",
    mock: "Mock system permission prompt — nothing is actually requested",
    systemTitle: "“Moa” would like to send you notifications",
    deniedMsg: "Continuing without notifications. You can turn them on anytime in settings.",
    deny: "Don’t Allow",
    allowedMsg: "Reply notifications turned on — it's a demo, so no real permission was requested.",
    allow: "Allow",
  },
};

/** 권한 요청 사전 안내: 기능을 쓰려 할 때 앱 화면으로 이유를 먼저, '계속'을 눌러야 시스템 권한 창(모형). 애플식은 버튼 하나, 안드로이드식은 '나중에'도. */
export function PermissionPriming({ locale = "ko" }: { locale?: Locale }) {
  const tx = PERMISSION_TEXT[locale];
  const id = useId();
  const [mode, setMode] = useState<"apple" | "android">("apple");
  const [view, setView] = useState<"app" | "prime" | "system">("app");
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState("");
  const feature = useRef<HTMLButtonElement>(null);
  const h = useRef<HTMLHeadingElement>(null);
  const focusRef = useFocusAfter();
  const back = (text: string) => {
    setView("app");
    setMsg(text);
    focusRef.current = () => feature.current;
  };

  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg
        legend={tx.style}
        value={mode}
        onChange={(m) => {
          setMode(m);
          setView("app");
          setMsg("");
        }}
        options={[
          ["apple", tx.apple],
          ["android", tx.android],
        ]}
      />
      <div className={screen}>
        {view === "app" && (
          <>
            <h4 className={heading}>{tx.title}</h4>
            <p className="mt-1 text-sm">
              {tx.status}
              <strong>{on ? tx.on : tx.off}</strong>
            </p>
            <button
              ref={feature}
              type="button"
              className={`${on ? secondaryBtn : primaryBtn} mt-2`}
              onClick={() => {
                if (on) {
                  setOn(false);
                  setMsg(tx.turnedOff);
                  return;
                }
                setView("prime");
                setMsg("");
                focusRef.current = () => h.current;
              }}
            >
              {on ? tx.turnOff : tx.turnOn}
            </button>
          </>
        )}
        {view === "prime" && (
          <section aria-labelledby={`${id}-p`}>
            <h4 id={`${id}-p`} ref={h} tabIndex={-1} className={heading}>
              {tx.primeTitle}
            </h4>
            <p className="mt-1 text-sm">{tx.primeBody}</p>
            <p className="mt-1 text-xs text-ink-muted">{tx.primeNext}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className={primaryBtn}
                onClick={() => {
                  setView("system");
                  focusRef.current = () => h.current;
                }}
              >
                {tx.cont}
              </button>
              {mode === "android" && (
                <button type="button" className={secondaryBtn} onClick={() => back(tx.laterMsg)}>
                  {tx.later}
                </button>
              )}
            </div>
          </section>
        )}
        {view === "system" && (
          <div role="dialog" aria-labelledby={`${id}-s`} className="mx-auto max-w-64 rounded-2xl border border-line bg-surface p-3 text-center shadow">
            <p className="text-[11px] font-bold text-ink-muted">{tx.mock}</p>
            <h4 id={`${id}-s`} ref={h} tabIndex={-1} className={`${heading} mt-1 text-sm`}>
              {tx.systemTitle}
            </h4>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" className={secondaryBtn} onClick={() => back(tx.deniedMsg)}>
                {tx.deny}
              </button>
              <button
                type="button"
                className={secondaryBtn}
                onClick={() => {
                  setOn(true);
                  back(tx.allowedMsg);
                }}
              >
                {tx.allow}
              </button>
            </div>
          </div>
        )}
      </div>
      <Status msg={msg} />
    </div>
  );
}
