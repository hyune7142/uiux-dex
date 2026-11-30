"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Live, Pills, sec, useFocusOnChange, useTimers } from "./ux";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 주의·인지와 기억 체험(T-10 묶음 2). 결과는 늘 글(role=status)로도 알린다.
// 출처의 실험을 그대로 재현한 것이 아니라 원리를 몸으로 느끼게 옮긴 '이 사전의 체험'이다.

const now = () => performance.now();
const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};
const cell = "rounded-lg border border-line bg-surface text-sm font-semibold text-ink hover:border-ink-muted";

/** 두 방식의 기록을 나란히 */
function Record({ label, items }: { label: string; items: { name: string; value?: string }[] }) {
  if (items.every((i) => i.value === undefined)) return null;
  return (
    <dl className="mt-2 grid grid-cols-2 gap-1.5 text-center" aria-label={label}>
      {items.map((i) => (
        <div key={i.name} className="rounded-lg bg-plate p-2">
          <dt className="text-xs text-ink-muted">{i.name}</dt>
          <dd className="text-sm font-bold tabular-nums">{i.value ?? "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ───────── 인지 부하: 같은 정보를 복잡한 화면 / 단순한 화면으로 ───────── */

const CL_TEXT = {
  ko: {
    rows: [
      { k: "상품 금액", v: "32,000원", tag: "BEST" },
      { k: "할인", v: "-3,200원", tag: "SALE" },
      { k: "배송비", v: "2,500원", tag: "HOT" },
      { k: "포인트 사용", v: "-1,000원", tag: "NEW" },
      { k: "적립 예정", v: "290원", tag: "EVENT" },
      { k: "결제 금액", v: "30,300원", tag: "PICK" },
    ],
    target: "배송비",
    wrong: (k: string) => `'${k}'가 아니에요. 배송비를 찾아 누르세요.`,
    took: (busy: boolean, t: string) => `${busy ? "복잡한" : "단순한"} 화면에서 ${t} 걸렸어요.${busy ? " 이번엔 단순한 화면으로 해 보세요." : ""}`,
    sec,
    legend: "같은 주문 요약을",
    busy: "복잡하게",
    clean: "단순하게",
    again: "다시 시작",
    start: "시작",
    find: "배송비 줄을 찾아 누르세요",
    more: "자세히 보기 >",
    idle: "시작을 누르면 줄 순서가 섞인 주문 요약이 나와요. 복잡한 화면과 단순한 화면에서 배송비를 찾는 시간을 비교해 보세요.",
    record: "화면별 걸린 시간",
    note: "정보는 똑같아요. 뜻 없는 글꼴 섞기·딱지·겹치는 링크는 이해를 돕지 않으면서 머리를 쓰게 하는 외재적 인지 부하예요(NN/g). 이 사전의 체험이라 두 번째가 더 빠른 익숙함도 섞여요.",
  },
  en: {
    rows: [
      { k: "Subtotal", v: "$32.00", tag: "BEST" },
      { k: "Discount", v: "-$3.20", tag: "SALE" },
      { k: "Shipping", v: "$2.50", tag: "HOT" },
      { k: "Points used", v: "-$1.00", tag: "NEW" },
      { k: "Points to earn", v: "$0.29", tag: "EVENT" },
      { k: "Total", v: "$30.30", tag: "PICK" },
    ],
    target: "Shipping",
    wrong: (k: string) => `That's '${k}'. Find and press Shipping.`,
    took: (busy: boolean, t: string) => `It took ${t} on the ${busy ? "busy" : "clean"} screen.${busy ? " Now try the clean screen." : ""}`,
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    legend: "Show the same order summary",
    busy: "Busy",
    clean: "Clean",
    again: "Start over",
    start: "Start",
    find: "Find and press the Shipping row",
    more: "See details >",
    idle: "Press Start to see an order summary with its rows shuffled. Compare how long it takes to find Shipping on the busy screen and on the clean screen.",
    record: "Time taken by screen",
    note: "The information is the same. Meaningless font mixing, badges and overlapping links make you think without helping you understand — extraneous cognitive load (NN/g). Since this is this dictionary's demo, the second try is also faster from familiarity.",
  },
};
const BUSY = ["text-base italic font-black", "text-xs uppercase tracking-widest font-medium", "text-lg font-light underline", "text-sm font-extrabold", "text-[15px] italic font-semibold", "text-base font-medium tracking-tight"];

export function CognitiveLoad({ locale = "ko" }: { locale?: Locale }) {
  const tx = CL_TEXT[locale];
  const [mode, setMode] = useState<"busy" | "clean">("busy");
  const [rows, setRows] = useState<typeof tx.rows | null>(null);
  const [times, setTimes] = useState<Partial<Record<"busy" | "clean", number>>>({});
  const [msg, setMsg] = useState("");
  const t0 = useRef(0);
  const box = useFocusOnChange(rows);
  const start = () => {
    setRows(shuffle(tx.rows));
    setMsg("");
    t0.current = now();
  };
  const pick = (k: string) => {
    if (k !== tx.target) return setMsg(tx.wrong(k));
    const ms = now() - t0.current;
    setTimes((t) => ({ ...t, [mode]: ms }));
    setMsg(tx.took(mode === "busy", tx.sec(ms)));
    setRows(null);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={mode}
        options={[
          { value: "busy", label: tx.busy },
          { value: "clean", label: tx.clean },
        ]}
        onChange={(v) => (setMode(v), setRows(null))}
      />
      <button type="button" className={`${primaryBtn} mt-3`} onClick={start}>
        {rows ? tx.again : tx.start}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {rows ? (
          <>
            <p className="text-base font-bold">{tx.find}</p>
            <ul className={`mt-2 grid gap-1 ${mode === "busy" ? "rounded-xl border-2 border-dashed border-accent p-1.5" : ""}`}>
              {rows.map((r, i) => (
                <li key={r.k}>
                  <button type="button" onClick={() => pick(r.k)} className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 text-left ${mode === "busy" ? `bg-plate ${BUSY[i]}` : "bg-surface text-sm"} border border-line hover:border-ink-muted`}>
                    <span className="min-w-0">
                      {mode === "busy" && <span className="mr-1.5 rounded bg-accent px-1 text-[10px] font-bold text-accent-ink not-italic">{r.tag}</span>}
                      {r.k}
                      {mode === "busy" && <span className="ml-1.5 text-xs text-accent underline">{tx.more}</span>}
                    </span>
                    <span className="shrink-0 tabular-nums">{r.v}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm text-ink-muted">{tx.idle}</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <Record label={tx.record} items={[{ name: tx.busy, value: times.busy ? tx.sec(times.busy) : undefined }, { name: tx.clean, value: times.clean ? tx.sec(times.clean) : undefined }]} />
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 작업 기억: 머리로만 더하기 vs 숫자가 계속 보이게(외부 기억) ───────── */

const SUMS: [number, number][] = [
  [353, 489],
  [267, 458],
  [476, 385],
  [538, 294],
  [649, 173],
];

const WM_TEXT = {
  ko: {
    sec,
    result: (ok: boolean, t: string) => `${ok ? "맞음" : "틀림"} · ${t}`,
    msg: (pair: [number, number], ok: boolean, r: string) => `${pair[0]} + ${pair[1]} = ${pair[0] + pair[1]}. ${ok ? "맞았어요" : "틀렸어요"} (${r}).`,
    legend: "숫자를",
    head: "3초 뒤 가림",
    visible: "계속 보이게",
    another: "다른 문제",
    get: "문제 받기",
    hidden: "숫자를 가렸어요 — 머릿속에 붙들어 둔 숫자로 더해 보세요.",
    sum: "두 수의 합 (머릿속으로 계산)",
    check: "확인",
    idle: "세 자리 수 두 개를 머릿속으로 더해요. 숫자가 가려지면 받아올림과 중간 합까지 머리에 붙들고 있어야 해요.",
    record: "방식별 결과",
    note: <>NN/g가 든 353 + 489 예를 옮겼어요. 숫자가 화면에 남아 있으면 화면이 종이처럼 &lsquo;외부 기억&rsquo;이 되어 작업 기억의 짐을 덜어 줘요.</> as ReactNode,
  },
  en: {
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    result: (ok: boolean, t: string) => `${ok ? "Right" : "Wrong"} · ${t}`,
    msg: (pair: [number, number], ok: boolean, r: string) => `${pair[0]} + ${pair[1]} = ${pair[0] + pair[1]}. ${ok ? "You got it" : "Not quite"} (${r}).`,
    legend: "The numbers",
    head: "Hidden after 3s",
    visible: "Stay visible",
    another: "Another problem",
    get: "Get a problem",
    hidden: "The numbers are hidden — add them using the numbers you're holding in your head.",
    sum: "Sum of the two numbers (work it out in your head)",
    check: "Check",
    idle: "Add two three-digit numbers in your head. Once the numbers are hidden, you have to hold the carries and partial sums in your head too.",
    record: "Results by method",
    note: "This uses the 353 + 489 example from NN/g. When the numbers stay on screen, the screen becomes ‘external memory’, like paper, and takes load off your working memory." as ReactNode,
  },
};

export function WorkingMemory({ locale = "ko" }: { locale?: Locale }) {
  const tx = WM_TEXT[locale];
  const [mode, setMode] = useState<"head" | "visible">("head");
  const [pair, setPair] = useState<[number, number] | null>(null);
  const [hidden, setHidden] = useState(false);
  const [text, setText] = useState("");
  const [res, setRes] = useState<Partial<Record<"head" | "visible", string>>>({});
  const [msg, setMsg] = useState("");
  const timers = useTimers();
  const t0 = useRef(0);
  const box = useFocusOnChange(pair);
  const id = useId();
  const start = () => {
    timers.clear();
    const p = SUMS[Math.floor(Math.random() * SUMS.length)];
    setPair(p);
    setHidden(false);
    setText("");
    setMsg("");
    t0.current = now();
    if (mode === "head") timers.after(3000, () => setHidden(true));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!pair || !text.trim()) return;
    const ok = Number(text.replace(/\D/g, "")) === pair[0] + pair[1];
    const r = tx.result(ok, tx.sec(now() - t0.current));
    setRes((x) => ({ ...x, [mode]: r }));
    setMsg(tx.msg(pair, ok, r));
    timers.clear();
    setPair(null);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={mode}
        options={[
          { value: "head", label: tx.head },
          { value: "visible", label: tx.visible },
        ]}
        onChange={(v) => (timers.clear(), setMode(v), setPair(null))}
      />
      <button type="button" className={`${primaryBtn} mt-3`} onClick={start}>
        {pair ? tx.another : tx.get}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {pair ? (
          <form onSubmit={submit}>
            <p className="rounded-xl bg-plate py-3 text-center text-2xl font-extrabold tabular-nums" aria-live="polite">
              {hidden ? "??? + ???" : `${pair[0]} + ${pair[1]}`}
            </p>
            {hidden && <p className="mt-1 text-xs text-ink-muted">{tx.hidden}</p>}
            <label htmlFor={id} className="mt-2 block text-sm font-bold">
              {tx.sum}
            </label>
            <div className="mt-1 flex gap-2">
              <input id={id} inputMode="numeric" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink" />
              <button type="submit" className={primaryBtn}>
                {tx.check}
              </button>
            </div>
          </form>
        ) : (
          <p className="text-sm text-ink-muted">{tx.idle}</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <Record label={tx.record} items={[{ name: tx.head, value: res.head }, { name: tx.visible, value: res.visible }]} />
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 선택적 주의: 가격을 찾는 동안 다른 표시는 걸러진다 ───────── */

const SELECT_TEXT = {
  ko: {
    goods: ["텀블러", "우산", "양말", "머그잔", "수첩", "손수건"],
    start: "시작",
    again: "새 목록으로 다시",
    idle: "상품 목록에서 가장 싼 상품을 찾는 과제예요. 시작을 누르세요.",
    find: "가장 싼 상품을 누르세요",
    cheaper: (name: string) => `${name}보다 싼 상품이 있어요.`,
    price: (p: number): ReactNode => <>{p.toLocaleString("ko-KR")}원</>,
    fast: "오늘 출발",
    ask: "방금 목록에서 '오늘 출발' 표시가 붙은 상품은 몇 개였나요?",
    count: (n: number) => `${n}개`,
    answer: (fastCount: number, guess: number | null) =>
      `정답은 ${fastCount}개 — ${guess === fastCount ? "맞혔어요." : `${guess}개라고 답했어요.`} 가격을 찾는 동안 목표와 상관없는 표시는 걸러지기 쉬워요(선택적 주의).`,
    check: "확인",
    done: <>다시 해 보면 이번엔 &lsquo;오늘 출발&rsquo;도 세게 될 거예요 — 목표가 바뀌면 보는 것도 바뀌어요.</> as ReactNode,
    note: "이 사전의 체험이에요. 사람은 지금 목표와 관련된 정보에 주의를 모으고 나머지는 걸러 내요(Laws of UX, NN/g).",
  },
  en: {
    goods: ["Tumbler", "Umbrella", "Socks", "Mug", "Notebook", "Handkerchief"],
    start: "Start",
    again: "Again with a new list",
    idle: "Your task is to find the cheapest item in a product list. Press Start.",
    find: "Press the cheapest item",
    cheaper: (name: string) => `There's an item cheaper than the ${name.toLowerCase()}.`,
    price: (p: number): ReactNode => `$${(p / 1000).toFixed(2)}`,
    fast: "Ships today",
    ask: "In the list you just saw, how many items had a 'Ships today' tag?",
    count: (n: number) => `${n}`,
    answer: (fastCount: number, guess: number | null) =>
      `The answer is ${fastCount} — ${guess === fastCount ? "you got it." : `you answered ${guess}.`} While you look for prices, labels unrelated to your goal tend to get filtered out (selective attention).`,
    check: "Check",
    done: "Try again, and this time you'll probably count the ‘Ships today’ tags too — when the goal changes, what you see changes." as ReactNode,
    note: "This dictionary's demo. People focus their attention on information related to their current goal and filter out the rest (Laws of UX, NN/g).",
  },
};

export function SelectiveAttention({ locale = "ko" }: { locale?: Locale }) {
  const tx = SELECT_TEXT[locale];
  const GOODS = tx.goods;
  const [round, setRound] = useState<{ items: { name: string; price: number; fast: boolean }[] } | null>(null);
  const [step, setStep] = useState<"idle" | "find" | "ask" | "done">("idle");
  const [guess, setGuess] = useState<number | null>(null);
  const [msg, setMsg] = useState("");
  const box = useFocusOnChange(step);
  const start = () => {
    const prices = shuffle([8900, 12500, 6900, 15800, 9900, 11200]);
    const fastN = 1 + Math.floor(Math.random() * 4);
    const fast = shuffle(GOODS.map((_, i) => i < fastN));
    setRound({ items: shuffle(GOODS).map((name, i) => ({ name, price: prices[i], fast: fast[i] })) });
    setGuess(null);
    setMsg("");
    setStep("find");
  };
  const fastCount = round?.items.filter((i) => i.fast).length ?? 0;
  const cheapest = round ? Math.min(...round.items.map((i) => i.price)) : 0;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={start}>
        {step === "idle" ? tx.start : tx.again}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">{tx.idle}</p>}
        {step === "find" && round && (
          <>
            <p className="text-base font-bold">{tx.find}</p>
            <ul className="mt-2 grid grid-cols-2 gap-1.5">
              {round.items.map((it) => (
                <li key={it.name}>
                  <button
                    type="button"
                    className={`${cell} flex min-h-16 w-full flex-col items-start justify-center gap-0.5 px-2.5 py-1.5 text-left`}
                    onClick={() => (it.price === cheapest ? setStep("ask") : setMsg(tx.cheaper(it.name)))}
                  >
                    <span>{it.name}</span>
                    <span className="tabular-nums">{tx.price(it.price)}</span>
                    {it.fast && <span className="rounded border border-ink-muted px-1 text-[11px] font-bold text-ink-muted">{tx.fast}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {step === "ask" && (
          <>
            <Pills legend={tx.ask} value={guess} options={[1, 2, 3, 4].map((n) => ({ value: n, label: tx.count(n) }))} onChange={setGuess} />
            <button
              type="button"
              className={`${primaryBtn} mt-3`}
              disabled={guess === null}
              onClick={() => {
                setStep("done");
                setMsg(tx.answer(fastCount, guess));
              }}
            >
              {tx.check}
            </button>
          </>
        )}
        {step === "done" && <p className="text-sm">{tx.done}</p>}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 배너 맹시: 같은 안내를 어디에, 어떤 모양으로 ───────── */

type Spot = "flow" | "top" | "rail";
const BANNER_TEXT = {
  ko: {
    adNotice: "★ 배송 지연 안내 ★ 2일 늦어져요!",
    plainNotice: "배송이 2일 늦어져요 — 11월 30일 도착 예정.",
    ad: "광고 · 겨울 세일 50%",
    resultAd: (flow: boolean) =>
      `광고처럼 꾸민 안내는 ${flow ? "본문 흐름 안에 있어도" : "광고 자리에 있으니 더욱"} 광고로 여겨 건너뛰기 쉬워요 — 눈에 띄게 하려고 다르게 꾸미면 오히려 역효과가 나기 쉬워요(NN/g).`,
    resultFlow: "본문과 같은 모양으로 읽는 흐름 안에 있어 지나치기 어려워요(NN/g 지침대로).",
    resultTop: "맨 위 띠는 전통적인 광고 자리라 본문처럼 꾸며도 건너뛰기 쉬워요 — 이 자리에 둔 중요한 안내는 사용성 시험으로 확인하라고 해요(NN/g).",
    resultRail: "오른쪽 단은 광고 자리이고 바로 옆 광고와 한 구역으로 묶여, 함께 무시되기 쉬워요(NN/g).",
    spotLegend: "안내 자리",
    top: "맨 위 띠",
    rail: "오른쪽 단",
    flow: "본문 흐름",
    lookLegend: "안내 모양",
    lookAd: "광고처럼",
    lookPlain: "본문처럼",
    caption: "주문 내역 페이지 모형",
    orders: "주문 내역",
    items: ["머그잔 · 9,900원", "수첩 · 6,900원"],
    note: "이 사전의 체험: 실제로 무시될지는 화면마다 다르니 예측일 뿐이에요. 근거는 NN/g 시선 추적 연구와 Laws of UX예요.",
  },
  en: {
    adNotice: "★ Shipping delay notice ★ 2 days late!",
    plainNotice: "Your delivery is 2 days late — now arriving November 30.",
    ad: "Ad · Winter sale 50% off",
    resultAd: (flow: boolean) =>
      `A notice styled like an ad gets taken for an ad and skipped${flow ? ", even inside the content flow" : " — all the more in an ad spot"}. Styling it differently to stand out tends to backfire (NN/g).`,
    resultFlow: "It looks like the content and sits in the reading flow, so it's hard to miss (as NN/g advises).",
    resultTop: "The top strip is a classic ad spot, so it's easy to skip even when styled like the content — NN/g says to confirm important notices placed here with usability testing.",
    resultRail: "The right rail is an ad spot, and the notice gets grouped with the ad right next to it, so both are easily ignored (NN/g).",
    spotLegend: "Notice position",
    top: "Top strip",
    rail: "Right rail",
    flow: "Content flow",
    lookLegend: "Notice style",
    lookAd: "Like an ad",
    lookPlain: "Like content",
    caption: "Order history page mock-up",
    orders: "Order history",
    items: ["Mug · $9.90", "Notebook · $6.90"],
    note: "This dictionary's demo: whether it actually gets ignored varies by screen, so this is only a prediction. Based on NN/g eye-tracking research and Laws of UX.",
  },
};
export function BannerBlindness({ locale = "ko" }: { locale?: Locale }) {
  const tx = BANNER_TEXT[locale];
  const [spot, setSpot] = useState<Spot>("top");
  const [look, setLook] = useState<"plain" | "ad">("ad");
  const notice = (
    <p className={look === "ad" ? "rounded-lg bg-accent p-2 text-center text-xs font-extrabold text-accent-ink" : "text-xs"}>
      {look === "ad" ? tx.adNotice : tx.plainNotice}
    </p>
  );
  const ad = <p className="rounded-lg border border-dashed border-ink-muted p-2 text-center text-[11px] text-ink-muted">{tx.ad}</p>;
  const result =
    look === "ad"
      ? tx.resultAd(spot === "flow")
      : spot === "flow"
        ? tx.resultFlow
        : spot === "top"
          ? tx.resultTop
          : tx.resultRail;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.spotLegend}
        value={spot}
        options={[
          { value: "top", label: tx.top },
          { value: "rail", label: tx.rail },
          { value: "flow", label: tx.flow },
        ]}
        onChange={setSpot}
      />
      <div className="mt-3">
        <Pills
          legend={tx.lookLegend}
          value={look}
          options={[
            { value: "ad", label: tx.lookAd },
            { value: "plain", label: tx.lookPlain },
          ]}
          onChange={setLook}
        />
      </div>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">{tx.caption}</figcaption>
        <div aria-hidden="true" className="mt-2 grid gap-2 rounded-xl border border-line bg-surface p-3">
          {spot === "top" ? notice : ad}
          <div className="grid grid-cols-[1fr_84px] gap-2">
            <div className="grid content-start gap-1.5">
              <p className="text-sm font-bold">{tx.orders}</p>
              {spot === "flow" && notice}
              {tx.items.map((x) => (
                <p key={x} className="rounded-md bg-plate px-2 py-1.5 text-xs">
                  {x}
                </p>
              ))}
            </div>
            <div className="grid content-start gap-1.5">
              {spot === "rail" ? notice : null}
              {ad}
            </div>
          </div>
        </div>
        <Live className="mt-2">{result}</Live>
      </figure>
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 변화 맹시: 빈 화면을 사이에 두고 번갈아 보이는 두 장면 ───────── */

const TILES = ["홈", "검색", "메일", "사진", "지도", "음악", "날씨", "달력", "시계", "메모", "설정", "카메라"];
const ALT: Record<string, string> = { 홈: "집", 검색: "검사", 메일: "메달", 사진: "사전", 지도: "지구", 음악: "음식", 날씨: "날짜", 달력: "달걀", 시계: "시간", 메모: "메뉴", 설정: "선정", 카메라: "카드" };
const CHANGE_TEXT = {
  ko: {
    tiles: TILES,
    alt: ALT,
    sec,
    wrong: (t: string) => `'${t}' 칸은 그대로예요. 계속 찾아보세요.`,
    found: (a: string, b: string, blank: boolean, time: string) => `찾았어요! '${a}' ↔ '${b}' — ${blank ? "빈 화면을 사이에 두고" : "빈 화면 없이"} ${time} 걸렸어요.`,
    legend: "장면 사이에 빈 화면",
    on: "넣기 (깜빡임)",
    off: "빼기",
    start: "시작",
    again: "새 문제",
    pause: "멈춤",
    resume: "다시 번갈아 보기",
    flip: "장면 바꾸기",
    idle: "시작을 누르면 두 장면이 번갈아 보여요.",
    task: "두 장면에서 바뀐 칸 하나를 찾아 누르세요.",
    record: "빈 화면 유무별 걸린 시간",
    withBlank: "빈 화면 넣기",
    noBlank: "빈 화면 빼기",
    note: "빈 화면이 끼면 바뀌는 순간의 움직임 단서가 지워져, 칸을 하나하나 비교해야 해요. 빈 화면 없이 바로 바뀌면 그 자리가 눈에 띄어요(NN/g, The Decision Lab의 깜빡임 실험을 옮긴 이 사전의 체험).",
    reduced: " 움직임 줄이기 설정이라 저절로 번갈아 보이지 않아요 — '장면 바꾸기'를 눌러 넘기세요.",
  },
  en: {
    tiles: ["Home", "Search", "Mail", "Photos", "Maps", "Music", "Weather", "Calendar", "Clock", "Notes", "Settings", "Camera"],
    alt: { Home: "Hose", Search: "Starch", Mail: "Nail", Photos: "Photon", Maps: "Mops", Music: "Magic", Weather: "Feather", Calendar: "Colander", Clock: "Cloak", Notes: "Nodes", Settings: "Sittings", Camera: "Cinema" } as Record<string, string>,
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    wrong: (t: string) => `The '${t}' tile hasn't changed. Keep looking.`,
    found: (a: string, b: string, blank: boolean, time: string) => `Found it! '${a}' ↔ '${b}' — took ${time} ${blank ? "with a blank screen in between" : "without a blank screen"}.`,
    legend: "Blank screen between scenes",
    on: "Add (flicker)",
    off: "Remove",
    start: "Start",
    again: "New puzzle",
    pause: "Pause",
    resume: "Resume alternating",
    flip: "Switch scene",
    idle: "Press Start and two scenes will alternate.",
    task: "Find and press the one tile that differs between the two scenes.",
    record: "Time taken, with and without a blank screen",
    withBlank: "With blank screen",
    noBlank: "Without blank screen",
    note: "A blank screen in between wipes out the motion cue at the moment of change, so you have to compare tile by tile. When it changes directly without a blank, the spot catches your eye (this dictionary's demo, adapted from the flicker experiments described by NN/g and The Decision Lab).",
    reduced: " Reduced motion is on, so the scenes won't alternate on their own — press 'Switch scene' to move between them.",
  },
};
const SHOW_MS = 1000;
const BLANK_MS = 250; // 빈 화면은 1.25초에 한 번 — 1초에 3번 넘게 깜빡이지 않는다(WCAG 2.3.1)

export function ChangeBlindness({ locale = "ko" }: { locale?: Locale }) {
  const tx = CHANGE_TEXT[locale];
  const tiles = tx.tiles;
  const reduced = useReducedMotion();
  const [blank, setBlank] = useState(true);
  const [target, setTarget] = useState<number | null>(null);
  const [scene, setScene] = useState<"a" | "b" | "blank">("a");
  const [running, setRunning] = useState(false);
  const [times, setTimes] = useState<Partial<Record<"blank" | "plain", number>>>({});
  const [msg, setMsg] = useState("");
  const timers = useTimers();
  const t0 = useRef(0);
  const next = useRef<"a" | "b">("b");

  const flip = () => {
    const to = next.current;
    next.current = to === "a" ? "b" : "a";
    if (blank) {
      setScene("blank");
      timers.after(BLANK_MS, () => setScene(to));
    } else setScene(to);
  };
  useEffect(() => {
    if (!running) return;
    const id = setInterval(flip, SHOW_MS + (blank ? BLANK_MS : 0));
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- flip은 blank만 읽고, blank가 바뀌면 다시 건다
  }, [running, blank]);

  const start = () => {
    timers.clear();
    setTarget(Math.floor(Math.random() * tiles.length));
    setScene("a");
    next.current = "b";
    setMsg("");
    t0.current = now();
    setRunning(!reduced);
  };
  const stop = () => (setRunning(false), timers.clear(), setScene((s) => (s === "blank" ? "a" : s)));
  const guess = (i: number) => {
    if (target === null) return;
    if (i !== target) return setMsg(tx.wrong(tiles[i]));
    const ms = now() - t0.current;
    setTimes((t) => ({ ...t, [blank ? "blank" : "plain"]: ms }));
    setMsg(tx.found(tiles[i], tx.alt[tiles[i]], blank, tx.sec(ms)));
    setTarget(null);
    stop();
  };
  const label = (i: number) => (scene === "b" && i === target ? tx.alt[tiles[i]] : tiles[i]);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={blank ? "on" : "off"}
        options={[
          { value: "on", label: tx.on },
          { value: "off", label: tx.off },
        ]}
        onChange={(v) => (stop(), setBlank(v === "on"), setTarget(null))}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className={primaryBtn} onClick={start}>
          {target === null ? tx.start : tx.again}
        </button>
        {target !== null && !reduced && (
          <button type="button" className={secondaryBtn} onClick={() => (running ? stop() : setRunning(true))}>
            {running ? tx.pause : tx.resume}
          </button>
        )}
        {target !== null && (reduced || !running) && (
          <button type="button" className={secondaryBtn} onClick={flip}>
            {tx.flip}
          </button>
        )}
      </div>
      <p className="mt-2 text-sm font-bold">{target === null ? tx.idle : tx.task}</p>
      <div data-scene={scene} className={`mt-2 grid grid-cols-4 gap-1.5 rounded-xl p-1.5 ${scene === "blank" ? "bg-plate" : "bg-surface"}`}>
        {tiles.map((t, i) => (
          <button key={t} type="button" data-changed={i === target || undefined} disabled={target === null} onClick={() => guess(i)} className={`${cell} h-11 disabled:opacity-100 ${scene === "blank" ? "opacity-0" : ""}`}>
            {label(i)}
          </button>
        ))}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <Record label={tx.record} items={[{ name: tx.withBlank, value: times.blank ? tx.sec(times.blank) : undefined }, { name: tx.noBlank, value: times.plain ? tx.sec(times.plain) : undefined }]} />
      <p className="mt-2 text-xs text-ink-muted">
        {tx.note}
        {reduced && tx.reduced}
      </p>
    </div>
  );
}

/* ───────── 무주의 맹시: 세는 동안 나타난 것 ───────── */

const JAMO = ["ㄱ", "ㄴ", "ㄷ"];
const COUNT_MS = 6000;

const IB_TEXT = {
  ko: {
    letters: JAMO,
    start: "6초 세기 시작",
    again: "다시",
    idle: <>자음 20개가 6초 동안 보여요. 그중 &lsquo;ㄱ&rsquo;이 몇 개인지 세는 과제예요.</> as ReactNode,
    count: <>&lsquo;ㄱ&rsquo;이 몇 개인지 세세요</> as ReactNode,
    gridLabel: "셀 자음",
    gorilla: "고릴라",
    howMany: "'ㄱ'은 몇 개였나요?",
    n: (n: number) => `${n}개`,
    sawAsk: "세는 동안 다른 것이 나타났나요?",
    yes: "예",
    no: "아니요",
    result: (answer: number, count: number | null, saw: "yes" | "no" | null) =>
      `'ㄱ'은 ${answer}개였어요(${count === answer ? "맞혔어요" : `${count}개라고 답함`}). 세는 동안 2초쯤부터 2.5초 동안 오른쪽 위에 '고릴라' 글자가 떠 있었어요 — ${saw === "yes" ? "알아챘군요." : "못 봤다면 그게 무주의 맹시예요: 다른 데 몰두하면 눈앞의 것도 안 보여요."}`,
    check: "확인",
    note: <>사이먼스·차브리스의 &lsquo;보이지 않는 고릴라&rsquo; 실험(패스를 세는 동안 지나간 고릴라를 약 절반이 못 봄, The Decision Lab)을 작게 옮긴 이 사전의 체험이에요. 결과는 사람마다 달라요.</> as ReactNode,
  },
  en: {
    letters: ["F", "E", "T"],
    start: "Start the 6-second count",
    again: "Again",
    idle: "20 letters appear for 6 seconds. Your task is to count how many of them are ‘F’." as ReactNode,
    count: "Count how many ‘F’s there are" as ReactNode,
    gridLabel: "Letters to count",
    gorilla: "gorilla",
    howMany: "How many 'F's were there?",
    n: (n: number) => String(n),
    sawAsk: "Did anything else appear while you were counting?",
    yes: "Yes",
    no: "No",
    result: (answer: number, count: number | null, saw: "yes" | "no" | null) =>
      `There were ${answer} 'F's (${count === answer ? "you got it" : `you answered ${count}`}). While you were counting, from about 2 seconds in, the word 'gorilla' sat in the top right for 2.5 seconds — ${saw === "yes" ? "you noticed it." : "if you missed it, that's inattentional blindness: when you're absorbed in something else, you miss what's right in front of you."}`,
    check: "Check",
    note: "This dictionary's small version of Simons & Chabris's ‘invisible gorilla’ experiment (while counting passes, about half missed a gorilla walking through — The Decision Lab). Results vary from person to person." as ReactNode,
  },
};

export function InattentionalBlindness({ locale = "ko" }: { locale?: Locale }) {
  const tx = IB_TEXT[locale];
  const letters = tx.letters;
  const [grid, setGrid] = useState<string[] | null>(null);
  const [step, setStep] = useState<"idle" | "count" | "ask" | "done">("idle");
  const [extra, setExtra] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [saw, setSaw] = useState<"yes" | "no" | null>(null);
  const [msg, setMsg] = useState("");
  const timers = useTimers();
  const box = useFocusOnChange(step);
  const answer = grid?.filter((g) => g === letters[0]).length ?? 0;
  const start = () => {
    timers.clear();
    const n = 5 + Math.floor(Math.random() * 4);
    setGrid(shuffle([...Array(n).fill(letters[0]), ...Array.from({ length: 20 - n }, (_, i) => letters[1 + (i % 2)])]));
    setCount(null);
    setSaw(null);
    setMsg("");
    setExtra(false);
    setStep("count");
    timers.after(2000, () => setExtra(true));
    timers.after(4500, () => setExtra(false));
    timers.after(COUNT_MS, () => setStep("ask"));
  };
  const options = [answer - 1, answer, answer + 1, answer + 2];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={start} disabled={step === "count"}>
        {step === "idle" ? tx.start : tx.again}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">{tx.idle}</p>}
        {step === "count" && grid && (
          <div className="relative">
            <p className="text-base font-bold">{tx.count}</p>
            <ul className="mt-2 grid grid-cols-5 gap-1.5" aria-label={tx.gridLabel}>
              {grid.map((g, i) => (
                <li key={i} className="rounded-lg bg-plate py-2 text-center text-lg font-bold">
                  {g}
                </li>
              ))}
            </ul>
            {extra && (
              <p data-extra className="absolute right-0 top-0 rounded-md border border-line bg-surface px-1.5 text-xs font-semibold text-ink-muted">
                {tx.gorilla}
              </p>
            )}
          </div>
        )}
        {step === "ask" && (
          <>
            <Pills legend={tx.howMany} value={count} options={options.map((n) => ({ value: n, label: tx.n(n) }))} onChange={setCount} />
            <div className="mt-3">
              <Pills
                legend={tx.sawAsk}
                value={saw}
                options={[
                  { value: "yes", label: tx.yes },
                  { value: "no", label: tx.no },
                ]}
                onChange={setSaw}
              />
            </div>
            <button
              type="button"
              className={`${primaryBtn} mt-3`}
              disabled={count === null || saw === null}
              onClick={() => {
                setStep("done");
                setMsg(tx.result(answer, count, saw));
              }}
            >
              {tx.check}
            </button>
          </>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 전주의 시각 속성: 튀는 것은 찾지 않아도 보인다 ───────── */

const PRE_TEXT = {
  ko: {
    wrong: "그 칸이 아니에요.",
    found: (pop: boolean, t: string) => `${pop ? "색·모양이 다른 칸" : "숫자를 읽어 찾은 칸"}: ${t} 걸렸어요.`,
    sec,
    legend: "찾을 칸이 다른 점",
    pop: "색·모양",
    read: "숫자만",
    restart: "다시 시작",
    start: "시작",
    findPop: "다른 하나를 찾아 누르세요",
    findRead: (n: number) => `${n}을(를) 찾아 누르세요`,
    cellLabel: (i: number, odd: boolean) => `${i}번 칸, ${odd ? "삼각형" : "원"}`,
    idle: "칸 30개에서 하나를 찾아요. 색·모양이 다르면 찾지 않아도 튀어 보이고, 숫자만 다르면 하나하나 읽어야 해요.",
    record: "방식별 걸린 시간",
    note: "찾는 칸은 색과 모양(삼각형)이 함께 달라요 — 색만으로 다르게 하면 색을 구분하기 어려운 사람에게 안 보여요(WCAG 1.4.1). 색·형태·위치는 주의를 기울이기 전에 처리되는 속성이에요(IxDF, NN/g).",
  },
  en: {
    wrong: "Not that cell.",
    found: (pop: boolean, t: string) => `${pop ? "Cell that differs in color and shape" : "Cell found by reading numbers"}: took ${t}.`,
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    legend: "How the target cell differs",
    pop: "Color & shape",
    read: "Numbers only",
    restart: "Start over",
    start: "Start",
    findPop: "Find and press the one that's different",
    findRead: (n: number) => `Find and press ${n}`,
    cellLabel: (i: number, odd: boolean) => `Cell ${i}, ${odd ? "triangle" : "circle"}`,
    idle: "Find one cell among 30. If it differs in color and shape it pops out without searching; if only the number differs, you have to read them one by one.",
    record: "Time taken by method",
    note: "The target cell differs in both color and shape (a triangle) — if only color differed, people who have trouble telling colors apart couldn't see it (WCAG 1.4.1). Color, form and position are properties processed before you pay attention (IxDF, NN/g).",
  },
};

export function PreattentiveAttributes({ locale = "ko" }: { locale?: Locale }) {
  const tx = PRE_TEXT[locale];
  const [mode, setMode] = useState<"pop" | "read">("pop");
  const [round, setRound] = useState<{ nums: number[]; target: number } | null>(null);
  const [times, setTimes] = useState<Partial<Record<"pop" | "read", number>>>({});
  const [msg, setMsg] = useState("");
  const t0 = useRef(0);
  const box = useFocusOnChange(round);
  const start = () => {
    const nums = shuffle(Array.from({ length: 30 }, (_, i) => 11 + i * 3 + (i % 2))); // 11~99의 서로 다른 수 — 찾을 칸이 하나뿐이게
    setRound({ nums, target: Math.floor(Math.random() * 30) });
    setMsg("");
    t0.current = now();
  };
  const pick = (i: number) => {
    if (!round) return;
    if (i !== round.target) return setMsg(tx.wrong);
    const ms = now() - t0.current;
    setTimes((t) => ({ ...t, [mode]: ms }));
    setMsg(tx.found(mode === "pop", tx.sec(ms)));
    setRound(null);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={mode}
        options={[
          { value: "pop", label: tx.pop },
          { value: "read", label: tx.read },
        ]}
        onChange={(v) => (setMode(v), setRound(null))}
      />
      <button type="button" className={`${primaryBtn} mt-3`} onClick={start}>
        {round ? tx.restart : tx.start}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {round ? (
          <>
            <p className="text-base font-bold">{mode === "pop" ? tx.findPop : tx.findRead(round.nums[round.target])}</p>
            <div className="mt-2 grid grid-cols-6 gap-1">
              {round.nums.map((n, i) => {
                const odd = mode === "pop" && i === round.target;
                return (
                  <button key={i} type="button" aria-label={mode === "pop" ? tx.cellLabel(i + 1, odd) : String(n)} onClick={() => pick(i)} className={`${cell} flex h-10 items-center justify-center`}>
                    {mode === "read" ? (
                      <span className="tabular-nums">{n}</span>
                    ) : odd ? (
                      <span aria-hidden="true" className="size-0 border-x-[9px] border-b-[16px] border-x-transparent border-b-accent" />
                    ) : (
                      <span aria-hidden="true" className="size-4 rounded-full bg-ink-muted" />
                    )}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <p className="text-sm text-ink-muted">{tx.idle}</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <Record label={tx.record} items={[{ name: tx.pop, value: times.pop ? tx.sec(times.pop) : undefined }, { name: tx.read, value: times.read ? tx.sec(times.read) : undefined }]} />
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 시각적 위계: 평평한 화면 vs 위계 있는 화면, 흐리게 보기 ───────── */

const VH_TEXT = {
  ko: {
    flat: "모두 같은 크기·굵기·모양이라 어디부터 볼지 정해지지 않아요.",
    flatBlur: " 흐리게 보면 덩어리 차이가 거의 없어요.",
    ranked: "상품명 → 가격 → '구매하기' 순으로 읽혀요(크기·대비·묶음).",
    rankedBlur: " 흐리게 해도 상품명과 채운 '구매하기' 버튼이 먼저 보여요 — 의도한 위계대로예요.",
    legend: "위계",
    flatLabel: "평평하게",
    rankedLabel: "위계 있게",
    blur: "흐리게 보기 (NN/g 점검법)",
    caption: "상품 상세 모형 — 내용은 같아요",
    name: "겨울 니트 머플러",
    price: "29,000원",
    desc: "부드러운 울 70% 혼방, 길이 180cm. 손세탁을 권해요.",
    buy: "구매하기",
    save: "찜하기",
    reviews: "리뷰 128개 보기",
  },
  en: {
    flat: "Everything has the same size, weight and shape, so there's no telling where to look first.",
    flatBlur: " Blurred, the blocks barely differ.",
    ranked: "It reads product name → price → 'Buy' (size, contrast, grouping).",
    rankedBlur: " Even blurred, the product name and the filled 'Buy' button show first — the hierarchy works as intended.",
    legend: "Hierarchy",
    flatLabel: "Flat",
    rankedLabel: "With hierarchy",
    blur: "Blur it (NN/g check)",
    caption: "Product detail mock — same content",
    name: "Winter Knit Scarf",
    price: "$29.00",
    desc: "Soft 70% wool blend, 180cm long. Hand wash recommended.",
    buy: "Buy",
    save: "Save",
    reviews: "See 128 reviews",
  },
};

export function VisualHierarchy({ locale = "ko" }: { locale?: Locale }) {
  const tx = VH_TEXT[locale];
  const [mode, setMode] = useState<"flat" | "ranked">("flat");
  const [blur, setBlur] = useState(false);
  const flat = mode === "flat";
  const result = flat
    ? `${tx.flat}${blur ? tx.flatBlur : ""}`
    : `${tx.ranked}${blur ? tx.rankedBlur : ""}`;
  const btn = (strong: boolean) => `rounded-lg px-3 py-2 text-center text-sm font-semibold ${flat ? "border border-line" : strong ? "bg-accent text-accent-ink" : "border border-line"}`;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={mode}
        options={[
          { value: "flat", label: tx.flatLabel },
          { value: "ranked", label: tx.rankedLabel },
        ]}
        onChange={setMode}
      />
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={blur} onChange={(e) => setBlur(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        {tx.blur}
      </label>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">{tx.caption}</figcaption>
        <div aria-hidden="true" className="mt-2 overflow-hidden rounded-xl border border-line bg-surface p-4" style={{ filter: blur ? "blur(6px)" : undefined }}>
          <p className={flat ? "text-sm" : "text-2xl font-extrabold"}>{tx.name}</p>
          <p className={flat ? "mt-1 text-sm" : "mt-1 text-lg font-bold tabular-nums"}>{tx.price}</p>
          <p className={flat ? "mt-1 text-sm" : "mt-3 text-xs text-ink-muted"}>{tx.desc}</p>
          <div className={`grid grid-cols-2 gap-2 ${flat ? "mt-2" : "mt-6"}`}>
            <span className={btn(true)}>{tx.buy}</span>
            <span className={btn(false)}>{tx.save}</span>
          </div>
          <p className={flat ? "mt-2 text-sm" : "mt-3 text-xs text-ink-muted underline"}>{tx.reviews}</p>
        </div>
        <Live className="mt-2">{result}</Live>
      </figure>
    </div>
  );
}

/* ───────── 회상보다 재인: 떠올려 적기 vs 보기에서 고르기 ───────── */

const ROR_TEXT = {
  ko: {
    isRecall: (t: string) => t.replace(/\s/g, "") === "취소선",
    answer: "위 첨자",
    result: (ok: boolean, t: string) => `${ok ? "맞음" : "틀림"} · ${t}`,
    sec,
    start: "시작",
    restart: "처음부터",
    idle: "문서 편집기의 서식 이름을 두 번 물어요. 한 번은 떠올려 적고(회상), 한 번은 보기에서 골라요(재인).",
    step1: "1 / 2 · 떠올려 적기",
    q1: "글자 가운데에 줄을 긋는 서식의 이름은?",
    check: "확인",
    step2: "2 / 2 · 보기에서 고르기",
    q2: "글자를 작게 줄 위로 올려 쓰는 서식의 이름은?",
    choices: ["아래 첨자", "위 첨자", "작은 대문자", "밑줄"],
    done: "보기가 주는 단서 덕분에 고르기가 떠올리기보다 더 쉬운 편이에요 — 메뉴가 명령어 입력보다 쉬운 이유예요(NN/g).",
    live: (a?: string, b?: string) => `떠올리기 ${a}, 고르기 ${b}.`,
    record: "방식별 결과",
    recall: "떠올려 적기",
    recognize: "보기에서 고르기",
    note: "이 사전의 체험이에요. 두 문제가 달라 난이도도 섞여요 — 재인이 쉬운 까닭은 기억을 꺼낼 단서가 더 많아서예요(NN/g).",
  },
  en: {
    isRecall: (t: string) => t.replace(/[\s-]/g, "").toLowerCase() === "strikethrough",
    answer: "Superscript",
    result: (ok: boolean, t: string) => `${ok ? "Correct" : "Wrong"} · ${t}`,
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    start: "Start",
    restart: "Start over",
    idle: "You'll be asked for the name of a text-editor format twice. Once you recall it and type it (recall), once you pick it from options (recognition).",
    step1: "1 / 2 · Recall and type",
    q1: "What's the name of the format that draws a line through the middle of text?",
    check: "Check",
    step2: "2 / 2 · Pick from options",
    q2: "What's the name of the format that writes text small and raised above the line?",
    choices: ["Subscript", "Superscript", "Small caps", "Underline"],
    done: "Thanks to the cues the options give, picking tends to be easier than recalling — that's why menus are easier than typing commands (NN/g).",
    live: (a?: string, b?: string) => `Recall ${a}, recognition ${b}.`,
    record: "Results by method",
    recall: "Recall and type",
    recognize: "Pick from options",
    note: "This dictionary's demo. The two questions differ, so difficulty is mixed in too — recognition is easier because there are more cues for retrieving the memory (NN/g).",
  },
};

export function RecognitionOverRecall({ locale = "ko" }: { locale?: Locale }) {
  const tx = ROR_TEXT[locale];
  const [step, setStep] = useState<"idle" | "recall" | "recognize" | "done">("idle");
  const [text, setText] = useState("");
  const [res, setRes] = useState<{ recall?: string; recognize?: string }>({});
  const t0 = useRef(0);
  const box = useFocusOnChange(step);
  const id = useId();
  const go = (s: typeof step) => (setStep(s), (t0.current = now()));
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setRes({ recall: tx.result(tx.isRecall(text), tx.sec(now() - t0.current)) });
    go("recognize");
  };
  const choose = (c: string) => {
    setRes((r) => ({ ...r, recognize: tx.result(c === tx.answer, tx.sec(now() - t0.current)) }));
    setStep("done");
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={() => (setText(""), setRes({}), go("recall"))}>
        {step === "idle" ? tx.start : tx.restart}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">{tx.idle}</p>}
        {step === "recall" && (
          <form onSubmit={submit}>
            <p className="text-xs font-bold text-ink-muted">{tx.step1}</p>
            <label htmlFor={id} className="mt-1 block text-base font-bold">
              {tx.q1}
            </label>
            <div className="mt-2 flex gap-2">
              <input id={id} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink" />
              <button type="submit" className={primaryBtn}>
                {tx.check}
              </button>
            </div>
          </form>
        )}
        {step === "recognize" && (
          <fieldset>
            <legend className="text-base font-bold">
              <span className="block text-xs text-ink-muted">{tx.step2}</span>
              {tx.q2}
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {tx.choices.map((c) => (
                <button key={c} type="button" className={`${cell} h-10`} onClick={() => choose(c)}>
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        {step === "done" && <p className="text-sm">{tx.done}</p>}
      </div>
      <Live className="mt-2 font-semibold">{step === "done" ? tx.live(res.recall, res.recognize) : ""}</Live>
      <Record label={tx.record} items={[{ name: tx.recall, value: res.recall }, { name: tx.recognize, value: res.recognize }]} />
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 계열 위치 효과: 차례로 본 낱말 중 기억난 위치 ───────── */

const POOL = ["사과", "기차", "연필", "바다", "구름", "시계", "모자", "우산", "거울", "사탕", "의자", "나무", "편지", "열쇠", "풍선", "양말", "접시", "단추"];
const N_WORDS = 9;
const WORD_MS = 1200;

const SERIAL_TEXT = {
  ko: {
    pool: POOL,
    has: (text: string, w: string) => text.includes(w),
    start: (idle: boolean) => (idle ? "낱말 9개 보기" : "새 낱말로 다시"),
    idle: "낱말 9개가 1.2초씩 차례로 나와요. 다 보고 나서 기억나는 낱말을 적어요.",
    nth: () => "번째: ",
    ask: "기억나는 낱말을 순서 상관없이 띄어 적으세요",
    check: "확인",
    byPos: "위치별로 기억한 낱말",
    mark: (w: string, hit: boolean) => `${w} ${hit ? "기억함" : "놓침"}`,
    live: (a: number, b: number, c: number) => `처음 3개 중 ${a}개, 가운데 3개 중 ${b}개, 끝 3개 중 ${c}개를 기억했어요.`,
    tally: "번 모아 보기 — 위치별 기억한 횟수: ",
    note: "처음 쪽(초두 효과)과 끝 쪽(최신 효과)이 가운데보다 잘 남기 쉬워요(Laws of UX, IxDF). 몇 번 해서 모아 보면 더 잘 드러나요 — 이 사전의 체험이라 한두 번은 다르게 나올 수 있어요.",
  },
  en: {
    pool: ["apple", "train", "pencil", "ocean", "cloud", "clock", "hat", "umbrella", "mirror", "candy", "chair", "tree", "letter", "key", "balloon", "sock", "plate", "button"],
    has: (text: string, w: string) => text.toLowerCase().includes(w),
    start: (idle: boolean) => (idle ? "Show 9 words" : "Again with new words"),
    idle: "Nine words appear one at a time, 1.2 seconds each. After seeing them all, type the words you remember.",
    nth: (n: number) => `${n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th"} word: `,
    ask: "Type the words you remember, in any order, separated by spaces",
    check: "Check",
    byPos: "Words remembered by position",
    mark: (w: string, hit: boolean) => `${w} ${hit ? "remembered" : "missed"}`,
    live: (a: number, b: number, c: number) =>
      `You remembered ${a} of the first 3, ${b} of the middle 3 and ${c} of the last 3.`,
    tally: " tries combined — times remembered by position: ",
    note: "The first items (primacy effect) and the last items (recency effect) tend to stick better than the middle ones (Laws of UX, IxDF). It shows more clearly when you combine several tries — this is this dictionary's demo, so one or two tries may come out differently.",
  },
};

export function SerialPositionEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = SERIAL_TEXT[locale];
  const [list, setList] = useState<string[]>([]);
  const [i, setI] = useState(-1);
  const [step, setStep] = useState<"idle" | "show" | "recall" | "done">("idle");
  const [text, setText] = useState("");
  const [hits, setHits] = useState<boolean[]>([]);
  const [total, setTotal] = useState<number[]>(Array(N_WORDS).fill(0));
  const [tries, setTries] = useState(0);
  const timers = useTimers();
  const box = useFocusOnChange(step);
  const id = useId();
  const start = () => {
    timers.clear();
    const l = shuffle(tx.pool).slice(0, N_WORDS);
    setList(l);
    setText("");
    setStep("show");
    l.forEach((_, k) => timers.after(k * WORD_MS, () => setI(k)));
    timers.after(N_WORDS * WORD_MS, () => setStep("recall"));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const h = list.map((w) => tx.has(text, w));
    setHits(h);
    setTotal((t) => t.map((n, k) => n + (h[k] ? 1 : 0)));
    setTries((n) => n + 1);
    setStep("done");
  };
  const part = (a: number, b: number) => hits.slice(a, b).filter(Boolean).length;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={start} disabled={step === "show"}>
        {tx.start(step === "idle")}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">{tx.idle}</p>}
        {step === "show" && (
          <p className="rounded-xl bg-plate py-5 text-center text-3xl font-extrabold" aria-live="polite">
            <span className="sr-only">{i + 1}{tx.nth(i + 1)}</span>
            {list[i]}
          </p>
        )}
        {step === "recall" && (
          <form onSubmit={submit}>
            <label htmlFor={id} className="block text-base font-bold">
              {tx.ask}
            </label>
            <div className="mt-2 flex gap-2">
              <input id={id} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink" />
              <button type="submit" className={primaryBtn}>
                {tx.check}
              </button>
            </div>
          </form>
        )}
        {step === "done" && (
          <ol className="grid grid-cols-9 gap-0.5 text-center text-xs" aria-label={tx.byPos}>
            {list.map((w, k) => (
              <li key={w} className={`rounded-md py-1.5 ${hits[k] ? "bg-accent font-bold text-accent-ink" : "bg-plate text-ink-muted"}`}>
                <span className="block tabular-nums">{k + 1}</span>
                <span className="block">{hits[k] ? "✓" : "–"}</span>
                <span className="sr-only">{tx.mark(w, hits[k])}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && tx.live(part(0, 3), part(3, 6), part(6, 9))}
      </Live>
      {tries > 1 && (
        <p className="mt-1 text-xs tabular-nums text-ink-muted">
          {tries}{tx.tally}{total.join(" · ")}
        </p>
      )}
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 점화 효과: 먼저 읽은 문장이 떠오르는 낱말을 기울인다 ───────── */

type Prime = "bread" | "bus";
// 영어 화면은 '버'로 시작하는 두 글자 낱말 대신 'bu'로 시작하는 낱말을 쓴다(NN/g의 bread → butter 예와 같은 짜임)
const PRIMING_TEXT = {
  ko: {
    primes: {
      bread: { text: "갓 구운 빵 냄새가 가게 밖까지 퍼졌다.", likely: "버터", name: "빵" },
      bus: { text: "아침 정류장에는 출근하는 사람들이 길게 줄을 서 있었다.", likely: "버스", name: "정류장" },
    },
    words: ["버터", "버스", "버섯", "버튼"],
    start: "시작",
    again: "다른 문장으로 다시",
    idle: "짧은 문장을 하나 읽고, 이어서 낱말 하나를 고르는 체험이에요.",
    read: "읽었어요",
    ask: "‘버’로 시작하는 두 글자 낱말 중 가장 먼저 떠오른 것은?",
    logItem: (name: string, c: string) => `${name} 문장 → ${c}`,
    live: (name: string, likely: string, picked: string) =>
      `방금 읽은 건 '${name}' 문장이었어요. 그 문장이 '${likely}'와 이어진 생각을 미리 깨워 두어 '${likely}'가 떠오르기 쉬워요. ${picked === likely ? `'${picked}'를 고르셨네요.` : `'${picked}'를 고르셨네요 — 점화는 경향이라 매번 그렇진 않아요.`}`,
    log: "기록: ",
    note: "NN/g의 빵 → butter 예를 우리말로 옮긴 이 사전의 체험이에요. 다른 문장으로 다시 해 보면 고른 낱말이 달라지는지 비교해 보세요.",
  },
  en: {
    primes: {
      bread: { text: "The smell of freshly baked bread drifted out of the shop.", likely: "butter", name: "bread" },
      bus: { text: "At the stop that morning, commuters stood waiting in a long line.", likely: "bus", name: "stop" },
    },
    words: ["butter", "bus", "bucket", "button"],
    start: "Start",
    again: "Again with the other sentence",
    idle: "In this demo you read one short sentence, then pick a word.",
    read: "I've read it",
    ask: "Of these words starting with ‘bu’, which came to mind first?",
    logItem: (name: string, c: string) => `${name} sentence → ${c}`,
    live: (name: string, likely: string, picked: string) =>
      `You just read the '${name}' sentence. It woke up thoughts linked to '${likely}' ahead of time, so '${likely}' comes to mind more easily. ${picked === likely ? `You picked '${picked}'.` : `You picked '${picked}' — priming is a tendency, so it doesn't happen every time.`}`,
    log: "Log: ",
    note: "This dictionary's demo is built on NN/g's bread → butter example. Try again with the other sentence and compare whether the word you pick changes.",
  },
};

export function Priming({ locale = "ko" }: { locale?: Locale }) {
  const tx = PRIMING_TEXT[locale];
  const [prime, setPrime] = useState<Prime>("bread");
  const [step, setStep] = useState<"idle" | "read" | "pick" | "done">("idle");
  const [choices, setChoices] = useState<string[]>([]);
  const [picked, setPicked] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const box = useFocusOnChange(step);
  const start = () => {
    setPrime(log.length === 0 ? (Math.random() < 0.5 ? "bread" : "bus") : prime === "bread" ? "bus" : "bread");
    setChoices(shuffle(tx.words));
    setStep("read");
  };
  const p = tx.primes[prime];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={start}>
        {step === "idle" ? tx.start : tx.again}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">{tx.idle}</p>}
        {step === "read" && (
          <>
            <p className="rounded-xl bg-plate p-4 text-base font-semibold">{p.text}</p>
            <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setStep("pick")}>
              {tx.read}
            </button>
          </>
        )}
        {step === "pick" && (
          <fieldset>
            <legend className="text-base font-bold">{tx.ask}</legend>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {choices.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`${cell} h-10`}
                  onClick={() => {
                    setPicked(c);
                    setLog((l) => [...l, tx.logItem(p.name, c)]);
                    setStep("done");
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && tx.live(p.name, p.likely, picked)}
      </Live>
      {log.length > 0 && <p className="mt-1 text-xs text-ink-muted">{tx.log}{log.join(" · ")}</p>}
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

/* ───────── 멘탈 모델: 오버레이에서 '뒤로'를 누르면 ───────── */

type Page = "list" | "detail" | "photo";
const MM_TEXT = {
  ko: {
    nowhere: "더 돌아갈 곳이 없어요.",
    overshoot: "사진만 닫힐 줄 알았는데 상품 목록까지 돌아가 버렸어요 — 오버레이를 새 페이지처럼 느끼는 멘탈 모델과 어긋나요(NN/g).",
    backPhoto: "기대대로 사진 보기만 닫히고 상품 상세로 돌아왔어요.",
    backPrev: "바로 전 화면으로 돌아왔어요.",
    closed: "닫기로 사진 보기를 닫았어요.",
    legend: "사진 보기(오버레이)를 열 때 방문 기록에",
    none: "안 넣음",
    push: "한 단계 넣음",
    back: "← 뒤로",
    list: "목록",
    detail: "상품 상세",
    listTitle: "상품 목록",
    product: "겨울 니트 머플러",
    open: "사진 크게 보기",
    viewer: "사진 보기",
    full: "사진 보기 (화면 전체)",
    close: "닫기",
    opened: "사진 보기가 열렸어요. 이제 위의 '← 뒤로'를 눌러 보세요.",
    note: "상품 → 사진 크게 보기 → ‘← 뒤로’ 순으로 눌러 보세요. NN/g가 든 뒤로 가기 예를 옮긴 이 사전의 체험이에요(실제 브라우저 기록은 바꾸지 않아요).",
  },
  en: {
    nowhere: "There's nowhere further back to go.",
    overshoot: "You expected only the photo to close, but it went all the way back to the product list — this breaks the mental model of the overlay as a new page (NN/g).",
    backPhoto: "As expected, only the photo viewer closed and you're back on the product page.",
    backPrev: "You're back on the previous screen.",
    closed: "Closed the photo viewer with Close.",
    legend: "When opening the photo viewer (overlay), the history entry is",
    none: "Not added",
    push: "Added one step",
    back: "← Back",
    list: "list",
    detail: "product",
    listTitle: "Product list",
    product: "Winter knit scarf",
    open: "View photo full size",
    viewer: "Photo viewer",
    full: "Photo viewer (full screen)",
    close: "Close",
    opened: "The photo viewer is open. Now press '← Back' above.",
    note: "Press the product → View photo full size → ‘← Back’ in that order. This dictionary's demo adapts NN/g's Back-button example (it doesn't change your real browser history).",
  },
};
export function MentalModel({ locale = "ko" }: { locale?: Locale }) {
  const tx = MM_TEXT[locale];
  const [push, setPush] = useState(false);
  const [stack, setStack] = useState<Page[]>(["list"]);
  const [msg, setMsg] = useState("");
  const page = stack[stack.length - 1];
  const box = useFocusOnChange(page);
  const go = (p: Page) => (setMsg(""), setStack((s) => [...s, p]));
  const back = () => {
    if (stack.length < 2) return setMsg(tx.nowhere);
    if (page === "photo" && !push) {
      // 오버레이를 기록에 넣지 않았으면 뒤로 가기가 오버레이를 연 페이지까지 지나쳐 버린다
      setStack((s) => s.slice(0, -2));
      return setMsg(tx.overshoot);
    }
    setStack((s) => s.slice(0, -1));
    setMsg(page === "photo" ? tx.backPhoto : tx.backPrev);
  };
  const close = () => (setStack((s) => s.slice(0, -1)), setMsg(tx.closed));
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={push ? "push" : "none"}
        options={[
          { value: "none", label: tx.none },
          { value: "push", label: tx.push },
        ]}
        onChange={(v) => (setPush(v === "push"), setStack(["list"]), setMsg(""))}
      />
      <div className="mt-3 overflow-hidden rounded-xl border border-line">
        <div className="flex items-center gap-2 border-b border-line bg-plate px-2 py-1.5">
          <button type="button" className="h-8 rounded-lg border border-line bg-surface px-2.5 text-sm font-semibold" onClick={back}>
            {tx.back}
          </button>
          <span className="truncate text-xs text-ink-muted">shop.example / {page === "list" ? tx.list : tx.detail}</span>
        </div>
        <div ref={box} tabIndex={-1} className="relative min-h-44 p-3 outline-none" onKeyDown={(e) => page === "photo" && e.key === "Escape" && close()}>
          {page === "list" && (
            <>
              <p className="text-base font-bold">{tx.listTitle}</p>
              <button type="button" className={`${cell} mt-2 h-10 w-full px-3 text-left`} onClick={() => go("detail")}>
                {`${tx.product} →`}
              </button>
            </>
          )}
          {page !== "list" && (
            <>
              <p className="text-base font-bold">{tx.product}</p>
              <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => go("photo")}>
                {tx.open}
              </button>
            </>
          )}
          {page === "photo" && (
            <div role="group" aria-label={tx.viewer} className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/90 p-3 text-canvas">
              <span aria-hidden="true" className="h-16 w-24 rounded-lg bg-plate" />
              <p className="text-sm font-semibold">{tx.full}</p>
              <button type="button" className="h-9 rounded-lg bg-surface px-3 text-sm font-semibold text-ink" onClick={close}>
                {tx.close}
              </button>
            </div>
          )}
        </div>
      </div>
      <Live className="mt-2 font-semibold">{msg || (page === "photo" ? tx.opened : "")}</Live>
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}
