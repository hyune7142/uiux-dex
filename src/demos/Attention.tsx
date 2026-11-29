"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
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

const ROWS = [
  { k: "상품 금액", v: "32,000원", tag: "BEST" },
  { k: "할인", v: "-3,200원", tag: "SALE" },
  { k: "배송비", v: "2,500원", tag: "HOT" },
  { k: "포인트 사용", v: "-1,000원", tag: "NEW" },
  { k: "적립 예정", v: "290원", tag: "EVENT" },
  { k: "결제 금액", v: "30,300원", tag: "PICK" },
];
const BUSY = ["text-base italic font-black", "text-xs uppercase tracking-widest font-medium", "text-lg font-light underline", "text-sm font-extrabold", "text-[15px] italic font-semibold", "text-base font-medium tracking-tight"];

export function CognitiveLoad() {
  const [mode, setMode] = useState<"busy" | "clean">("busy");
  const [rows, setRows] = useState<typeof ROWS | null>(null);
  const [times, setTimes] = useState<Partial<Record<"busy" | "clean", number>>>({});
  const [msg, setMsg] = useState("");
  const t0 = useRef(0);
  const box = useFocusOnChange(rows);
  const start = () => {
    setRows(shuffle(ROWS));
    setMsg("");
    t0.current = now();
  };
  const pick = (k: string) => {
    if (k !== "배송비") return setMsg(`'${k}'가 아니에요. 배송비를 찾아 누르세요.`);
    const ms = now() - t0.current;
    setTimes((t) => ({ ...t, [mode]: ms }));
    setMsg(`${mode === "busy" ? "복잡한" : "단순한"} 화면에서 ${sec(ms)} 걸렸어요.${mode === "busy" ? " 이번엔 단순한 화면으로 해 보세요." : ""}`);
    setRows(null);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="같은 주문 요약을"
        value={mode}
        options={[
          { value: "busy", label: "복잡하게" },
          { value: "clean", label: "단순하게" },
        ]}
        onChange={(v) => (setMode(v), setRows(null))}
      />
      <button type="button" className={`${primaryBtn} mt-3`} onClick={start}>
        {rows ? "다시 시작" : "시작"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {rows ? (
          <>
            <p className="text-base font-bold">배송비 줄을 찾아 누르세요</p>
            <ul className={`mt-2 grid gap-1 ${mode === "busy" ? "rounded-xl border-2 border-dashed border-accent p-1.5" : ""}`}>
              {rows.map((r, i) => (
                <li key={r.k}>
                  <button type="button" onClick={() => pick(r.k)} className={`flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 text-left ${mode === "busy" ? `bg-plate ${BUSY[i]}` : "bg-surface text-sm"} border border-line hover:border-ink-muted`}>
                    <span className="min-w-0">
                      {mode === "busy" && <span className="mr-1.5 rounded bg-accent px-1 text-[10px] font-bold text-accent-ink not-italic">{r.tag}</span>}
                      {r.k}
                      {mode === "busy" && <span className="ml-1.5 text-xs text-accent underline">자세히 보기 &gt;</span>}
                    </span>
                    <span className="shrink-0 tabular-nums">{r.v}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm text-ink-muted">시작을 누르면 줄 순서가 섞인 주문 요약이 나와요. 복잡한 화면과 단순한 화면에서 배송비를 찾는 시간을 비교해 보세요.</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <Record label="화면별 걸린 시간" items={[{ name: "복잡하게", value: times.busy ? sec(times.busy) : undefined }, { name: "단순하게", value: times.clean ? sec(times.clean) : undefined }]} />
      <p className="mt-2 text-xs text-ink-muted">정보는 똑같아요. 뜻 없는 글꼴 섞기·딱지·겹치는 링크는 이해를 돕지 않으면서 머리를 쓰게 하는 외재적 인지 부하예요(NN/g). 이 사전의 체험이라 두 번째가 더 빠른 익숙함도 섞여요.</p>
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

export function WorkingMemory() {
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
    const r = `${ok ? "맞음" : "틀림"} · ${sec(now() - t0.current)}`;
    setRes((x) => ({ ...x, [mode]: r }));
    setMsg(`${pair[0]} + ${pair[1]} = ${pair[0] + pair[1]}. ${ok ? "맞았어요" : "틀렸어요"} (${r}).`);
    timers.clear();
    setPair(null);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="숫자를"
        value={mode}
        options={[
          { value: "head", label: "3초 뒤 가림" },
          { value: "visible", label: "계속 보이게" },
        ]}
        onChange={(v) => (timers.clear(), setMode(v), setPair(null))}
      />
      <button type="button" className={`${primaryBtn} mt-3`} onClick={start}>
        {pair ? "다른 문제" : "문제 받기"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {pair ? (
          <form onSubmit={submit}>
            <p className="rounded-xl bg-plate py-3 text-center text-2xl font-extrabold tabular-nums" aria-live="polite">
              {hidden ? "??? + ???" : `${pair[0]} + ${pair[1]}`}
            </p>
            {hidden && <p className="mt-1 text-xs text-ink-muted">숫자를 가렸어요 — 머릿속에 붙들어 둔 숫자로 더해 보세요.</p>}
            <label htmlFor={id} className="mt-2 block text-sm font-bold">
              두 수의 합 (머릿속으로 계산)
            </label>
            <div className="mt-1 flex gap-2">
              <input id={id} inputMode="numeric" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink" />
              <button type="submit" className={primaryBtn}>
                확인
              </button>
            </div>
          </form>
        ) : (
          <p className="text-sm text-ink-muted">세 자리 수 두 개를 머릿속으로 더해요. 숫자가 가려지면 받아올림과 중간 합까지 머리에 붙들고 있어야 해요.</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <Record label="방식별 결과" items={[{ name: "3초 뒤 가림", value: res.head }, { name: "계속 보이게", value: res.visible }]} />
      <p className="mt-2 text-xs text-ink-muted">NN/g가 든 353 + 489 예를 옮겼어요. 숫자가 화면에 남아 있으면 화면이 종이처럼 &lsquo;외부 기억&rsquo;이 되어 작업 기억의 짐을 덜어 줘요.</p>
    </div>
  );
}

/* ───────── 선택적 주의: 가격을 찾는 동안 다른 표시는 걸러진다 ───────── */

const GOODS = ["텀블러", "우산", "양말", "머그잔", "수첩", "손수건"];

export function SelectiveAttention() {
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
        {step === "idle" ? "시작" : "새 목록으로 다시"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">상품 목록에서 가장 싼 상품을 찾는 과제예요. 시작을 누르세요.</p>}
        {step === "find" && round && (
          <>
            <p className="text-base font-bold">가장 싼 상품을 누르세요</p>
            <ul className="mt-2 grid grid-cols-2 gap-1.5">
              {round.items.map((it) => (
                <li key={it.name}>
                  <button
                    type="button"
                    className={`${cell} flex min-h-16 w-full flex-col items-start justify-center gap-0.5 px-2.5 py-1.5 text-left`}
                    onClick={() => (it.price === cheapest ? setStep("ask") : setMsg(`${it.name}보다 싼 상품이 있어요.`))}
                  >
                    <span>{it.name}</span>
                    <span className="tabular-nums">{it.price.toLocaleString("ko-KR")}원</span>
                    {it.fast && <span className="rounded border border-ink-muted px-1 text-[11px] font-bold text-ink-muted">오늘 출발</span>}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {step === "ask" && (
          <>
            <Pills legend="방금 목록에서 '오늘 출발' 표시가 붙은 상품은 몇 개였나요?" value={guess} options={[1, 2, 3, 4].map((n) => ({ value: n, label: `${n}개` }))} onChange={setGuess} />
            <button
              type="button"
              className={`${primaryBtn} mt-3`}
              disabled={guess === null}
              onClick={() => {
                setStep("done");
                setMsg(`정답은 ${fastCount}개 — ${guess === fastCount ? "맞혔어요." : `${guess}개라고 답했어요.`} 가격을 찾는 동안 목표와 상관없는 표시는 걸러지기 쉬워요(선택적 주의).`);
              }}
            >
              확인
            </button>
          </>
        )}
        {step === "done" && <p className="text-sm">다시 해 보면 이번엔 &lsquo;오늘 출발&rsquo;도 세게 될 거예요 — 목표가 바뀌면 보는 것도 바뀌어요.</p>}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <p className="mt-2 text-xs text-ink-muted">이 사전의 체험이에요. 사람은 지금 목표와 관련된 정보에 주의를 모으고 나머지는 걸러 내요(Laws of UX, NN/g).</p>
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

export function InattentionalBlindness() {
  const [grid, setGrid] = useState<string[] | null>(null);
  const [step, setStep] = useState<"idle" | "count" | "ask" | "done">("idle");
  const [extra, setExtra] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [saw, setSaw] = useState<"yes" | "no" | null>(null);
  const [msg, setMsg] = useState("");
  const timers = useTimers();
  const box = useFocusOnChange(step);
  const answer = grid?.filter((g) => g === "ㄱ").length ?? 0;
  const start = () => {
    timers.clear();
    const n = 5 + Math.floor(Math.random() * 4);
    setGrid(shuffle([...Array(n).fill("ㄱ"), ...Array.from({ length: 20 - n }, (_, i) => JAMO[1 + (i % 2)])]));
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
        {step === "idle" ? "6초 세기 시작" : "다시"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">자음 20개가 6초 동안 보여요. 그중 &lsquo;ㄱ&rsquo;이 몇 개인지 세는 과제예요.</p>}
        {step === "count" && grid && (
          <div className="relative">
            <p className="text-base font-bold">&lsquo;ㄱ&rsquo;이 몇 개인지 세세요</p>
            <ul className="mt-2 grid grid-cols-5 gap-1.5" aria-label="셀 자음">
              {grid.map((g, i) => (
                <li key={i} className="rounded-lg bg-plate py-2 text-center text-lg font-bold">
                  {g}
                </li>
              ))}
            </ul>
            {extra && (
              <p data-extra className="absolute right-0 top-0 rounded-md border border-line bg-surface px-1.5 text-xs font-semibold text-ink-muted">
                고릴라
              </p>
            )}
          </div>
        )}
        {step === "ask" && (
          <>
            <Pills legend="'ㄱ'은 몇 개였나요?" value={count} options={options.map((n) => ({ value: n, label: `${n}개` }))} onChange={setCount} />
            <div className="mt-3">
              <Pills
                legend="세는 동안 다른 것이 나타났나요?"
                value={saw}
                options={[
                  { value: "yes", label: "예" },
                  { value: "no", label: "아니요" },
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
                setMsg(
                  `'ㄱ'은 ${answer}개였어요(${count === answer ? "맞혔어요" : `${count}개라고 답함`}). 세는 동안 2초쯤부터 2.5초 동안 오른쪽 위에 '고릴라' 글자가 떠 있었어요 — ${saw === "yes" ? "알아챘군요." : "못 봤다면 그게 무주의 맹시예요: 다른 데 몰두하면 눈앞의 것도 안 보여요."}`,
                );
              }}
            >
              확인
            </button>
          </>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <p className="mt-2 text-xs text-ink-muted">사이먼스·차브리스의 &lsquo;보이지 않는 고릴라&rsquo; 실험(패스를 세는 동안 지나간 고릴라를 약 절반이 못 봄, The Decision Lab)을 작게 옮긴 이 사전의 체험이에요. 결과는 사람마다 달라요.</p>
    </div>
  );
}

/* ───────── 전주의 시각 속성: 튀는 것은 찾지 않아도 보인다 ───────── */

export function PreattentiveAttributes() {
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
    if (i !== round.target) return setMsg("그 칸이 아니에요.");
    const ms = now() - t0.current;
    setTimes((t) => ({ ...t, [mode]: ms }));
    setMsg(`${mode === "pop" ? "색·모양이 다른 칸" : "숫자를 읽어 찾은 칸"}: ${sec(ms)} 걸렸어요.`);
    setRound(null);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="찾을 칸이 다른 점"
        value={mode}
        options={[
          { value: "pop", label: "색·모양" },
          { value: "read", label: "숫자만" },
        ]}
        onChange={(v) => (setMode(v), setRound(null))}
      />
      <button type="button" className={`${primaryBtn} mt-3`} onClick={start}>
        {round ? "다시 시작" : "시작"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {round ? (
          <>
            <p className="text-base font-bold">{mode === "pop" ? "다른 하나를 찾아 누르세요" : `${round.nums[round.target]}을(를) 찾아 누르세요`}</p>
            <div className="mt-2 grid grid-cols-6 gap-1">
              {round.nums.map((n, i) => {
                const odd = mode === "pop" && i === round.target;
                return (
                  <button key={i} type="button" aria-label={mode === "pop" ? `${i + 1}번 칸, ${odd ? "삼각형" : "원"}` : String(n)} onClick={() => pick(i)} className={`${cell} flex h-10 items-center justify-center`}>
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
          <p className="text-sm text-ink-muted">칸 30개에서 하나를 찾아요. 색·모양이 다르면 찾지 않아도 튀어 보이고, 숫자만 다르면 하나하나 읽어야 해요.</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      <Record label="방식별 걸린 시간" items={[{ name: "색·모양", value: times.pop ? sec(times.pop) : undefined }, { name: "숫자만", value: times.read ? sec(times.read) : undefined }]} />
      <p className="mt-2 text-xs text-ink-muted">찾는 칸은 색과 모양(삼각형)이 함께 달라요 — 색만으로 다르게 하면 색을 구분하기 어려운 사람에게 안 보여요(WCAG 1.4.1). 색·형태·위치는 주의를 기울이기 전에 처리되는 속성이에요(IxDF, NN/g).</p>
    </div>
  );
}

/* ───────── 시각적 위계: 평평한 화면 vs 위계 있는 화면, 흐리게 보기 ───────── */

export function VisualHierarchy() {
  const [mode, setMode] = useState<"flat" | "ranked">("flat");
  const [blur, setBlur] = useState(false);
  const flat = mode === "flat";
  const result = flat
    ? `모두 같은 크기·굵기·모양이라 어디부터 볼지 정해지지 않아요.${blur ? " 흐리게 보면 덩어리 차이가 거의 없어요." : ""}`
    : `상품명 → 가격 → '구매하기' 순으로 읽혀요(크기·대비·묶음).${blur ? " 흐리게 해도 상품명과 채운 '구매하기' 버튼이 먼저 보여요 — 의도한 위계대로예요." : ""}`;
  const btn = (strong: boolean) => `rounded-lg px-3 py-2 text-center text-sm font-semibold ${flat ? "border border-line" : strong ? "bg-accent text-accent-ink" : "border border-line"}`;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="위계"
        value={mode}
        options={[
          { value: "flat", label: "평평하게" },
          { value: "ranked", label: "위계 있게" },
        ]}
        onChange={setMode}
      />
      <label className="mt-3 flex items-center gap-2 text-sm">
        <input type="checkbox" checked={blur} onChange={(e) => setBlur(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        흐리게 보기 (NN/g 점검법)
      </label>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">상품 상세 모형 — 내용은 같아요</figcaption>
        <div aria-hidden="true" className="mt-2 overflow-hidden rounded-xl border border-line bg-surface p-4" style={{ filter: blur ? "blur(6px)" : undefined }}>
          <p className={flat ? "text-sm" : "text-2xl font-extrabold"}>겨울 니트 머플러</p>
          <p className={flat ? "mt-1 text-sm" : "mt-1 text-lg font-bold tabular-nums"}>29,000원</p>
          <p className={flat ? "mt-1 text-sm" : "mt-3 text-xs text-ink-muted"}>부드러운 울 70% 혼방, 길이 180cm. 손세탁을 권해요.</p>
          <div className={`grid grid-cols-2 gap-2 ${flat ? "mt-2" : "mt-6"}`}>
            <span className={btn(true)}>구매하기</span>
            <span className={btn(false)}>찜하기</span>
          </div>
          <p className={flat ? "mt-2 text-sm" : "mt-3 text-xs text-ink-muted underline"}>리뷰 128개 보기</p>
        </div>
        <Live className="mt-2">{result}</Live>
      </figure>
    </div>
  );
}

/* ───────── 회상보다 재인: 떠올려 적기 vs 보기에서 고르기 ───────── */

export function RecognitionOverRecall() {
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
    setRes({ recall: `${text.replace(/\s/g, "") === "취소선" ? "맞음" : "틀림"} · ${sec(now() - t0.current)}` });
    go("recognize");
  };
  const choose = (c: string) => {
    setRes((r) => ({ ...r, recognize: `${c === "위 첨자" ? "맞음" : "틀림"} · ${sec(now() - t0.current)}` }));
    setStep("done");
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={() => (setText(""), setRes({}), go("recall"))}>
        {step === "idle" ? "시작" : "처음부터"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">문서 편집기의 서식 이름을 두 번 물어요. 한 번은 떠올려 적고(회상), 한 번은 보기에서 골라요(재인).</p>}
        {step === "recall" && (
          <form onSubmit={submit}>
            <p className="text-xs font-bold text-ink-muted">1 / 2 · 떠올려 적기</p>
            <label htmlFor={id} className="mt-1 block text-base font-bold">
              글자 가운데에 줄을 긋는 서식의 이름은?
            </label>
            <div className="mt-2 flex gap-2">
              <input id={id} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink" />
              <button type="submit" className={primaryBtn}>
                확인
              </button>
            </div>
          </form>
        )}
        {step === "recognize" && (
          <fieldset>
            <legend className="text-base font-bold">
              <span className="block text-xs text-ink-muted">2 / 2 · 보기에서 고르기</span>
              글자를 작게 줄 위로 올려 쓰는 서식의 이름은?
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {["아래 첨자", "위 첨자", "작은 대문자", "밑줄"].map((c) => (
                <button key={c} type="button" className={`${cell} h-10`} onClick={() => choose(c)}>
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
        )}
        {step === "done" && <p className="text-sm">보기가 주는 단서 덕분에 고르기가 떠올리기보다 더 쉬운 편이에요 — 메뉴가 명령어 입력보다 쉬운 이유예요(NN/g).</p>}
      </div>
      <Live className="mt-2 font-semibold">{step === "done" ? `떠올리기 ${res.recall}, 고르기 ${res.recognize}.` : ""}</Live>
      <Record label="방식별 결과" items={[{ name: "떠올려 적기", value: res.recall }, { name: "보기에서 고르기", value: res.recognize }]} />
      <p className="mt-2 text-xs text-ink-muted">이 사전의 체험이에요. 두 문제가 달라 난이도도 섞여요 — 재인이 쉬운 까닭은 기억을 꺼낼 단서가 더 많아서예요(NN/g).</p>
    </div>
  );
}

/* ───────── 계열 위치 효과: 차례로 본 낱말 중 기억난 위치 ───────── */

const POOL = ["사과", "기차", "연필", "바다", "구름", "시계", "모자", "우산", "거울", "사탕", "의자", "나무", "편지", "열쇠", "풍선", "양말", "접시", "단추"];
const N_WORDS = 9;
const WORD_MS = 1200;

export function SerialPositionEffect() {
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
    const l = shuffle(POOL).slice(0, N_WORDS);
    setList(l);
    setText("");
    setStep("show");
    l.forEach((_, k) => timers.after(k * WORD_MS, () => setI(k)));
    timers.after(N_WORDS * WORD_MS, () => setStep("recall"));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const h = list.map((w) => text.includes(w));
    setHits(h);
    setTotal((t) => t.map((n, k) => n + (h[k] ? 1 : 0)));
    setTries((n) => n + 1);
    setStep("done");
  };
  const part = (a: number, b: number) => hits.slice(a, b).filter(Boolean).length;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={start} disabled={step === "show"}>
        {step === "idle" ? "낱말 9개 보기" : "새 낱말로 다시"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">낱말 9개가 1.2초씩 차례로 나와요. 다 보고 나서 기억나는 낱말을 적어요.</p>}
        {step === "show" && (
          <p className="rounded-xl bg-plate py-5 text-center text-3xl font-extrabold" aria-live="polite">
            <span className="sr-only">{i + 1}번째: </span>
            {list[i]}
          </p>
        )}
        {step === "recall" && (
          <form onSubmit={submit}>
            <label htmlFor={id} className="block text-base font-bold">
              기억나는 낱말을 순서 상관없이 띄어 적으세요
            </label>
            <div className="mt-2 flex gap-2">
              <input id={id} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink" />
              <button type="submit" className={primaryBtn}>
                확인
              </button>
            </div>
          </form>
        )}
        {step === "done" && (
          <ol className="grid grid-cols-9 gap-0.5 text-center text-xs" aria-label="위치별로 기억한 낱말">
            {list.map((w, k) => (
              <li key={w} className={`rounded-md py-1.5 ${hits[k] ? "bg-accent font-bold text-accent-ink" : "bg-plate text-ink-muted"}`}>
                <span className="block tabular-nums">{k + 1}</span>
                <span className="block">{hits[k] ? "✓" : "–"}</span>
                <span className="sr-only">{`${w} ${hits[k] ? "기억함" : "놓침"}`}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" && `처음 3개 중 ${part(0, 3)}개, 가운데 3개 중 ${part(3, 6)}개, 끝 3개 중 ${part(6, 9)}개를 기억했어요.`}
      </Live>
      {tries > 1 && (
        <p className="mt-1 text-xs tabular-nums text-ink-muted">
          {tries}번 모아 보기 — 위치별 기억한 횟수: {total.join(" · ")}
        </p>
      )}
      <p className="mt-2 text-xs text-ink-muted">처음 쪽(초두 효과)과 끝 쪽(최신 효과)이 가운데보다 잘 남기 쉬워요(Laws of UX, IxDF). 몇 번 해서 모아 보면 더 잘 드러나요 — 이 사전의 체험이라 한두 번은 다르게 나올 수 있어요.</p>
    </div>
  );
}

/* ───────── 점화 효과: 먼저 읽은 문장이 떠오르는 낱말을 기울인다 ───────── */

const PRIMES = {
  bread: { text: "갓 구운 빵 냄새가 가게 밖까지 퍼졌다.", likely: "버터" },
  bus: { text: "아침 정류장에는 출근하는 사람들이 길게 줄을 서 있었다.", likely: "버스" },
} as const;
type Prime = keyof typeof PRIMES;

export function Priming() {
  const [prime, setPrime] = useState<Prime>("bread");
  const [step, setStep] = useState<"idle" | "read" | "pick" | "done">("idle");
  const [choices, setChoices] = useState<string[]>([]);
  const [picked, setPicked] = useState("");
  const [log, setLog] = useState<string[]>([]);
  const box = useFocusOnChange(step);
  const start = () => {
    setPrime(log.length === 0 ? (Math.random() < 0.5 ? "bread" : "bus") : prime === "bread" ? "bus" : "bread");
    setChoices(shuffle(["버터", "버스", "버섯", "버튼"]));
    setStep("read");
  };
  const p = PRIMES[prime];
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <button type="button" className={primaryBtn} onClick={start}>
        {step === "idle" ? "시작" : "다른 문장으로 다시"}
      </button>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "idle" && <p className="text-sm text-ink-muted">짧은 문장을 하나 읽고, 이어서 낱말 하나를 고르는 체험이에요.</p>}
        {step === "read" && (
          <>
            <p className="rounded-xl bg-plate p-4 text-base font-semibold">{p.text}</p>
            <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setStep("pick")}>
              읽었어요
            </button>
          </>
        )}
        {step === "pick" && (
          <fieldset>
            <legend className="text-base font-bold">&lsquo;버&rsquo;로 시작하는 두 글자 낱말 중 가장 먼저 떠오른 것은?</legend>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {choices.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`${cell} h-10`}
                  onClick={() => {
                    setPicked(c);
                    setLog((l) => [...l, `${prime === "bread" ? "빵" : "정류장"} 문장 → ${c}`]);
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
        {step === "done" &&
          `방금 읽은 건 '${prime === "bread" ? "빵" : "정류장"}' 문장이었어요. 그 문장이 '${p.likely}'와 이어진 생각을 미리 깨워 두어 '${p.likely}'가 떠오르기 쉬워요. ${picked === p.likely ? `'${picked}'를 고르셨네요.` : `'${picked}'를 고르셨네요 — 점화는 경향이라 매번 그렇진 않아요.`}`}
      </Live>
      {log.length > 0 && <p className="mt-1 text-xs text-ink-muted">기록: {log.join(" · ")}</p>}
      <p className="mt-2 text-xs text-ink-muted">NN/g의 빵 → butter 예를 우리말로 옮긴 이 사전의 체험이에요. 다른 문장으로 다시 해 보면 고른 낱말이 달라지는지 비교해 보세요.</p>
    </div>
  );
}

/* ───────── 멘탈 모델: 오버레이에서 '뒤로'를 누르면 ───────── */

type Page = "list" | "detail" | "photo";
export function MentalModel() {
  const [push, setPush] = useState(false);
  const [stack, setStack] = useState<Page[]>(["list"]);
  const [msg, setMsg] = useState("");
  const page = stack[stack.length - 1];
  const box = useFocusOnChange(page);
  const go = (p: Page) => (setMsg(""), setStack((s) => [...s, p]));
  const back = () => {
    if (stack.length < 2) return setMsg("더 돌아갈 곳이 없어요.");
    if (page === "photo" && !push) {
      // 오버레이를 기록에 넣지 않았으면 뒤로 가기가 오버레이를 연 페이지까지 지나쳐 버린다
      setStack((s) => s.slice(0, -2));
      return setMsg("사진만 닫힐 줄 알았는데 상품 목록까지 돌아가 버렸어요 — 오버레이를 새 페이지처럼 느끼는 멘탈 모델과 어긋나요(NN/g).");
    }
    setStack((s) => s.slice(0, -1));
    setMsg(page === "photo" ? "기대대로 사진 보기만 닫히고 상품 상세로 돌아왔어요." : "바로 전 화면으로 돌아왔어요.");
  };
  const close = () => (setStack((s) => s.slice(0, -1)), setMsg("닫기로 사진 보기를 닫았어요."));
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend="사진 보기(오버레이)를 열 때 방문 기록에"
        value={push ? "push" : "none"}
        options={[
          { value: "none", label: "안 넣음" },
          { value: "push", label: "한 단계 넣음" },
        ]}
        onChange={(v) => (setPush(v === "push"), setStack(["list"]), setMsg(""))}
      />
      <div className="mt-3 overflow-hidden rounded-xl border border-line">
        <div className="flex items-center gap-2 border-b border-line bg-plate px-2 py-1.5">
          <button type="button" className="h-8 rounded-lg border border-line bg-surface px-2.5 text-sm font-semibold" onClick={back}>
            ← 뒤로
          </button>
          <span className="truncate text-xs text-ink-muted">shop.example / {page === "list" ? "목록" : "상품 상세"}</span>
        </div>
        <div ref={box} tabIndex={-1} className="relative min-h-44 p-3 outline-none" onKeyDown={(e) => page === "photo" && e.key === "Escape" && close()}>
          {page === "list" && (
            <>
              <p className="text-base font-bold">상품 목록</p>
              <button type="button" className={`${cell} mt-2 h-10 w-full px-3 text-left`} onClick={() => go("detail")}>
                겨울 니트 머플러 →
              </button>
            </>
          )}
          {page !== "list" && (
            <>
              <p className="text-base font-bold">겨울 니트 머플러</p>
              <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => go("photo")}>
                사진 크게 보기
              </button>
            </>
          )}
          {page === "photo" && (
            <div role="group" aria-label="사진 보기" className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/90 p-3 text-canvas">
              <span aria-hidden="true" className="h-16 w-24 rounded-lg bg-plate" />
              <p className="text-sm font-semibold">사진 보기 (화면 전체)</p>
              <button type="button" className="h-9 rounded-lg bg-surface px-3 text-sm font-semibold text-ink" onClick={close}>
                닫기
              </button>
            </div>
          )}
        </div>
      </div>
      <Live className="mt-2 font-semibold">{msg || (page === "photo" ? "사진 보기가 열렸어요. 이제 위의 '← 뒤로'를 눌러 보세요." : "")}</Live>
      <p className="mt-2 text-xs text-ink-muted">상품 → 사진 크게 보기 → &lsquo;← 뒤로&rsquo; 순으로 눌러 보세요. NN/g가 든 뒤로 가기 예를 옮긴 이 사전의 체험이에요(실제 브라우저 기록은 바꾸지 않아요).</p>
    </div>
  );
}
