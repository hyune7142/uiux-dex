"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { Live, Pick, sec, useFocusOnChange, useTimers } from "./ux";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn } from "./ui";

const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// 지금 시각(ms). 누를 때만 부른다.
const now = () => performance.now();

const FRUITS = ["사과", "배", "포도", "귤", "감", "키위", "망고", "수박", "참외", "딸기", "자두", "복숭아", "체리", "레몬", "바나나", "석류"];

// 시간 표시: 한국어는 공용 sec 그대로, 영어는 "1.23s"
const secOf = (locale: Locale) => (ms: number) => (locale === "en" ? `${(ms / 1000).toFixed(2)}s` : sec(ms));

const HICK_TEXT = {
  ko: {
    fruits: FRUITS,
    wrong: (f: string, t: string) => `'${f}'가 아니에요. '${t}'를 찾아 누르세요.`,
    took: (n: number, s: string) => `보기 ${n}개에서 ${s} 걸렸어요.`,
    count: "보기 수",
    unit: (v: number) => `${v}개`,
    restart: "다시 시작",
    start: "시작",
    hint: "보기 수를 고르고 시작을 누르면 찾을 과일이 나와요. 2개와 16개를 번갈아 해 보세요.",
    table: "보기 수별 걸린 시간",
    note: "보기가 2배가 될 때마다 시간이 한 칸씩 늘어나는 게 힉의 법칙이에요. 여기선 위치가 매번 바뀌어 찾는 시간도 섞여요 — 원전 실험은 이미 익힌 보기로 잽니다.",
  },
  en: {
    fruits: ["Apple", "Pear", "Grape", "Tangerine", "Persimmon", "Kiwi", "Mango", "Watermelon", "Melon", "Strawberry", "Plum", "Peach", "Cherry", "Lemon", "Banana", "Pomegranate"],
    wrong: (f: string, t: string) => `‘${f}’ isn’t it. Find and tap ‘${t}’.`,
    took: (n: number, s: string) => `Took ${s} with ${n} options.`,
    count: "Options",
    unit: (v: number) => `${v}`,
    restart: "Restart",
    start: "Start",
    hint: "Pick a number of options and press Start to see which fruit to find. Try 2 and 16 in turn.",
    table: "Time by number of options",
    note: "Hick’s law says each doubling of options adds one more step of time. Here the positions shuffle every round, so search time gets mixed in too — the original experiment used options people had already learned.",
  },
};

/**
 * 힉의 법칙 체험: 보기 수(2·4·8·16)를 고르고 '시작'을 누르면 찾을 과일이 나온다.
 * 그 과일 버튼을 누르기까지 걸린 시간을 보기 수별로 남겨 비교한다.
 */
export function HicksLaw({ locale = "ko" }: { locale?: Locale }) {
  const x = HICK_TEXT[locale];
  const s = secOf(locale);
  const [n, setN] = useState(4);
  const [round, setRound] = useState<{ target: string; options: string[] } | null>(null);
  const [results, setResults] = useState<Record<number, number>>({});
  const [msg, setMsg] = useState("");
  const t0 = useRef(0);
  const box = useFocusOnChange(round?.target ?? "");

  const start = () => {
    const options = shuffle(x.fruits.slice(0, n));
    setRound({ target: options[Math.floor(Math.random() * n)], options });
    setMsg("");
    t0.current = now();
  };
  const pick = (f: string) => {
    if (!round) return;
    if (f !== round.target) {
      setMsg(x.wrong(f, round.target));
      return;
    }
    const ms = now() - t0.current;
    setResults((r) => ({ ...r, [n]: ms }));
    setMsg(x.took(n, s(ms)));
    setRound(null);
  };

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick
          label={x.count}
          value={n}
          options={[2, 4, 8, 16].map((v) => ({ value: v, label: x.unit(v) }))}
          onChange={(v) => {
            setN(v);
            setRound(null);
          }}
        />
        <button type="button" className={primaryBtn} onClick={start}>
          {round ? x.restart : x.start}
        </button>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {round ? (
          <>
            <p className="text-base font-bold">
              {locale === "en" ? (
                <>
                  Find and tap <span className="text-accent">{round.target}</span>
                </>
              ) : (
                <>
                  <span className="text-accent">{round.target}</span>를 찾아 누르세요
                </>
              )}
            </p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {round.options.map((f) => (
                <button key={f} type="button" className="h-10 rounded-lg border border-line bg-surface text-sm font-semibold text-ink hover:border-ink-muted" onClick={() => pick(f)}>
                  {f}
                </button>
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-ink-muted">{x.hint}</p>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      {Object.keys(results).length > 0 && (
        <dl className="mt-2 grid grid-cols-4 gap-1.5 text-center" aria-label={x.table}>
          {[2, 4, 8, 16].map((k) => (
            <div key={k} className="rounded-lg bg-plate p-2">
              <dt className="text-xs text-ink-muted">{locale === "en" ? k : <>{k}개</>}</dt>
              <dd className="text-sm font-bold tabular-nums">{results[k] ? s(results[k]) : "—"}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        {x.note}
      </p>
    </div>
  );
}

const FITTS_TEXT = {
  ko: {
    sizes: [
      { value: 24, label: "작게 (24px)" },
      { value: 48, label: "보통 (48px)" },
      { value: 96, label: "크게 (96px)" },
    ],
    distances: [
      { value: "near" as const, label: "가깝게" },
      { value: "far" as const, label: "멀게" },
    ],
    size: "목표 크기",
    dist: "거리",
    go: "출발",
    target: "목표",
    armed: "목표(동그라미)를 누르세요!",
    idle: "출발을 누른 뒤 동그라미를 누르세요.",
    recent: "최근 기록",
    note: "작고 먼 목표일수록 오래 걸려요. 피츠의 법칙은 마우스·손가락 조작의 법칙이라, 키보드로는 거리 대신 Tab 횟수가 시간을 좌우해요.",
  },
  en: {
    sizes: [
      { value: 24, label: "Small (24px)" },
      { value: 48, label: "Medium (48px)" },
      { value: 96, label: "Large (96px)" },
    ],
    distances: [
      { value: "near" as const, label: "Near" },
      { value: "far" as const, label: "Far" },
    ],
    size: "Target size",
    dist: "Distance",
    go: "Start",
    target: "Target",
    armed: "Tap the target (circle)!",
    idle: "Press Start, then tap the circle.",
    recent: "Recent results",
    note: "Small, far targets take longer. Fitts’s law is about mouse and finger movement — with a keyboard, the number of Tab presses decides the time instead of distance.",
  },
};

/**
 * 피츠의 법칙 체험: 목표 크기·거리를 고르고 '출발'을 누른 뒤 목표를 누르기까지의 시간을 잰다.
 */
export function FittsLaw({ locale = "ko" }: { locale?: Locale }) {
  const x = FITTS_TEXT[locale];
  const s = secOf(locale);
  const SIZES = x.sizes;
  const [size, setSize] = useState(48);
  const [dist, setDist] = useState<"near" | "far">("far");
  const [armed, setArmed] = useState(false);
  const [results, setResults] = useState<{ key: string; ms: number }[]>([]);
  const t0 = useRef(0);
  const label = `${SIZES.find((z) => z.value === size)!.label.split(" ")[0]} · ${x.distances.find((d) => d.value === dist)!.label}`;

  const hit = () => {
    if (!armed) return;
    const ms = now() - t0.current;
    setArmed(false);
    setResults((r) => [{ key: label, ms }, ...r.filter((e) => e.key !== label)].slice(0, 6));
  };

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick label={x.size} value={size} options={SIZES} onChange={(v) => (setSize(v), setArmed(false))} />
        <Pick label={x.dist} value={dist} options={x.distances} onChange={(v) => (setDist(v), setArmed(false))} />
      </div>
      <div className="relative mt-3 h-36 overflow-hidden rounded-xl bg-plate">
        <button
          type="button"
          className="absolute top-1/2 left-2 h-12 -translate-y-1/2 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-ink"
          onClick={() => {
            t0.current = now();
            setArmed(true);
          }}
        >
          {x.go}
        </button>
        <button
          type="button"
          aria-label={x.target}
          disabled={!armed}
          onClick={hit}
          style={{ width: size, height: size, ...(dist === "near" ? { left: 96 } : { right: 8 }) }}
          className="absolute top-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-accent-soft disabled:border-line disabled:bg-surface"
        />
      </div>
      <Live className="mt-2 font-semibold">
        {armed ? x.armed : results[0] ? `${results[0].key}: ${s(results[0].ms)}` : x.idle}
      </Live>
      {results.length > 1 && (
        <ul className="mt-1 grid grid-cols-2 gap-1.5 text-sm sm:grid-cols-3" aria-label={x.recent}>
          {results.map((r) => (
            <li key={r.key} className="rounded-lg bg-plate px-2 py-1.5">
              <span className="text-ink-muted">{r.key}</span> <b className="tabular-nums">{s(r.ms)}</b>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        {x.note}
      </p>
    </div>
  );
}

const JAKOB_TEXT = {
  ko: {
    layouts: [
      { value: "familiar" as const, label: "익숙한 배치" },
      { value: "novel" as const, label: "낯선 배치" },
    ],
    result: (familiar: boolean, t: string) => `${familiar ? "익숙한" : "낯선"} 배치: ${t}`,
    miss: "그건 장바구니가 아니에요.",
    layout: "배치",
    start: "시작",
    running: "장바구니를 열어 보세요",
    idle: "시작을 누르면 장바구니를 찾는 시간을 재요",
    shop: "모아샵",
    search: "검색",
    login: "로그인",
    cart: "🛒 장바구니",
    account: "회원",
    news: "◇ 소식",
    saved: "◎ 찜",
    picked: "▣ 담은 상품",
    browse: "△ 둘러보기",
    note: "낯선 배치는 장바구니가 아래쪽에 ‘담은 상품’이라는 다른 이름으로 숨어 있어요. 사람들은 다른 사이트에서 익힌 자리(오른쪽 위)부터 찾아요.",
  },
  en: {
    layouts: [
      { value: "familiar" as const, label: "Familiar layout" },
      { value: "novel" as const, label: "Unfamiliar layout" },
    ],
    result: (familiar: boolean, t: string) => `${familiar ? "Familiar" : "Unfamiliar"} layout: ${t}`,
    miss: "That’s not the cart.",
    layout: "Layout",
    start: "Start",
    running: "Open the cart",
    idle: "Press Start to time how long it takes to find the cart",
    shop: "MoaShop",
    search: "Search",
    login: "Log in",
    cart: "🛒 Cart",
    account: "Account",
    news: "◇ News",
    saved: "◎ Saved",
    picked: "▣ Picked items",
    browse: "△ Browse",
    note: "In the unfamiliar layout, the cart hides at the bottom under a different name, ‘Picked items’. People look first where other sites taught them to (top right).",
  },
};

/** 제이콥의 법칙 체험: 같은 쇼핑몰 머리말을 익숙한/낯선 배치로 바꿔 '장바구니'를 찾는 시간을 잰다. */
export function JakobsLaw({ locale = "ko" }: { locale?: Locale }) {
  const x = JAKOB_TEXT[locale];
  const s = secOf(locale);
  const LAYOUTS = x.layouts;
  const [layout, setLayout] = useState<"familiar" | "novel">("familiar");
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<Partial<Record<"familiar" | "novel", number>>>({});
  const [msg, setMsg] = useState("");
  const t0 = useRef(0);
  const box = useFocusOnChange(running);

  const done = () => {
    if (!running) return;
    const ms = now() - t0.current;
    setResults((r) => ({ ...r, [layout]: ms }));
    setRunning(false);
    setMsg(x.result(layout === "familiar", s(ms)));
  };
  const miss = () => running && setMsg(x.miss);
  const item = "h-9 rounded-lg px-2 text-sm font-semibold text-ink hover:bg-plate";

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick label={x.layout} value={layout} options={LAYOUTS} onChange={(v) => (setLayout(v), setRunning(false))} />
        <button
          type="button"
          className={primaryBtn}
          onClick={() => {
            setRunning(true);
            setMsg("");
            t0.current = now();
          }}
        >
          {x.start}
        </button>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        <p className="text-base font-bold">{running ? x.running : x.idle}</p>
        {running && (
          <div className="mt-2 rounded-xl border border-line bg-surface">
            {layout === "familiar" ? (
              <div className="flex items-center gap-1 p-2">
                <button type="button" className={`${item} font-extrabold`} onClick={miss}>
                  {x.shop}
                </button>
                <span className="mx-1 h-9 flex-1 rounded-lg bg-plate px-3 text-sm leading-9 text-ink-muted">{x.search}</span>
                <button type="button" className={item} onClick={miss}>
                  {x.login}
                </button>
                <button type="button" className={item} onClick={done}>
                  {x.cart}
                </button>
              </div>
            ) : (
              <div className="p-2">
                <div className="flex items-center gap-1">
                  <button type="button" className={item} onClick={miss}>
                    {x.account}
                  </button>
                  <button type="button" className={item} onClick={miss}>
                    {x.news}
                  </button>
                  <span className="flex-1" />
                  <button type="button" className={`${item} font-extrabold`} onClick={miss}>
                    {x.shop}
                  </button>
                </div>
                <div className="mt-6 flex items-center gap-1 border-t border-line pt-2">
                  <button type="button" className={item} onClick={miss}>
                    {x.saved}
                  </button>
                  <button type="button" className={item} onClick={done}>
                    {x.picked}
                  </button>
                  <button type="button" className={item} onClick={miss}>
                    {x.browse}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
      {(results.familiar || results.novel) && (
        <dl className="mt-1 grid grid-cols-2 gap-1.5 text-center">
          {LAYOUTS.map((l) => (
            <div key={l.value} className="rounded-lg bg-plate p-2">
              <dt className="text-xs text-ink-muted">{l.label}</dt>
              <dd className="text-sm font-bold tabular-nums">{results[l.value] ? s(results[l.value]!) : "—"}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-xs text-ink-muted">
        {x.note}
      </p>
    </div>
  );
}

const NUMBERS = { plain: "5829174630", chunked: "7314082596" };
const chunk = (s: string) => `${s.slice(0, 3)}-${s.slice(3, 7)}-${s.slice(7)}`;

const MILLER_TEXT = {
  ko: {
    label: "보여 주는 방식",
    plainOpt: "붙여서 (10자리)",
    chunkedOpt: "끊어서 (3·4·3)",
    show: "3초 보기",
    recall: "방금 본 숫자를 기억나는 대로 적어 보세요",
    check: "확인",
    idle: "방식을 고르고 3초 보기를 누르세요. 두 방식을 다 해 보고 비교해요.",
    scores: "맞은 자리 수",
    plain: "붙여서",
    chunked: "끊어서",
    note: "숫자 10개는 기억하기 벅차지만, 덩어리 3개로 끊으면 훨씬 쉬워져요. 핵심은 ‘7개’가 아니라 덩어리로 묶기(청킹)예요.",
  },
  en: {
    label: "How it's shown",
    plainOpt: "Run together (10 digits)",
    chunkedOpt: "Chunked (3·4·3)",
    show: "Show for 3 seconds",
    recall: "Type the number you just saw, as best you remember it",
    check: "Check",
    idle: "Choose a format and press Show for 3 seconds. Try both formats and compare.",
    scores: "Digits correct",
    plain: "Run together",
    chunked: "Chunked",
    note: "Ten digits are hard to remember, but split into three chunks they get much easier. The point isn't ‘seven items’ — it's grouping into chunks (chunking).",
  },
};

/** 밀러의 법칙(청킹) 체험: 10자리 숫자를 붙여서/끊어서 3초 보여 주고, 기억나는 대로 적게 해 맞은 자리 수를 비교한다. */
export function MillersLaw({ locale = "ko" }: { locale?: Locale }) {
  const tx = MILLER_TEXT[locale];
  const [mode, setMode] = useState<"plain" | "chunked">("plain");
  const [step, setStep] = useState<"idle" | "show" | "recall">("idle");
  const [text, setText] = useState("");
  const [scores, setScores] = useState<Partial<Record<"plain" | "chunked", number>>>({});
  const timers = useTimers();
  const box = useFocusOnChange(step);
  const input = useRef<HTMLInputElement>(null);
  const id = useId();
  const answer = NUMBERS[mode];

  const show = () => {
    timers.clear();
    setText("");
    setStep("show");
    timers.after(3000, () => setStep("recall"));
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const d = text.replace(/\D/g, "");
    if (!d) return input.current?.focus();
    const ok = [...answer].filter((c, i) => d[i] === c).length;
    setScores((s) => ({ ...s, [mode]: ok }));
    setStep("idle");
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick
          label={tx.label}
          value={mode}
          options={[
            { value: "plain", label: tx.plainOpt },
            { value: "chunked", label: tx.chunkedOpt },
          ]}
          onChange={(v) => (timers.clear(), setMode(v), setStep("idle"))}
        />
        <button type="button" className={primaryBtn} onClick={show} disabled={step === "show"}>
          {tx.show}
        </button>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "show" && (
          <p className="rounded-xl bg-plate py-4 text-center text-3xl font-extrabold tracking-wider tabular-nums" aria-live="polite">
            {mode === "plain" ? answer : chunk(answer)}
          </p>
        )}
        {step === "recall" && (
          <form onSubmit={submit}>
            <label htmlFor={id} className="block text-base font-bold">
              {tx.recall}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                ref={input}
                id={id}
                inputMode="numeric"
                autoComplete="off"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink"
              />
              <button type="submit" className={primaryBtn}>
                {tx.check}
              </button>
            </div>
          </form>
        )}
        {step === "idle" && <p className="text-sm text-ink-muted">{tx.idle}</p>}
      </div>
      {(scores.plain !== undefined || scores.chunked !== undefined) && (
        <dl className="mt-3 grid grid-cols-2 gap-1.5 text-center" aria-label={tx.scores}>
          {(["plain", "chunked"] as const).map((k) => (
            <div key={k} className="rounded-lg bg-plate p-2">
              <dt className="text-xs text-ink-muted">{k === "plain" ? tx.plain : tx.chunked}</dt>
              <dd className="text-lg font-bold tabular-nums">{scores[k] !== undefined ? `${scores[k]} / 10` : "—"}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-2 text-xs text-ink-muted">{tx.note}</p>
    </div>
  );
}

const DELAYS = [100, 400, 1000, 3000];
const DOHERTY_TEXT = {
  ko: {
    feel: {
      100: "0.1초 — 즉시 반응한다고 느껴요.",
      400: "0.4초 — 흐름이 끊기지 않아요(도허티 임계).",
      1000: "1초 — 멈칫하지만 생각은 이어져요.",
      3000: "3초 — 기다린다고 느껴요. 기다림 표시가 필요해요.",
    } as Record<number, string>,
    delay: "응답 지연",
    secUnit: "초",
    search: <>&lsquo;우산&rsquo; 검색</>,
    loading: "불러오는 중…",
    results: ["접이식 우산", "장우산", "우산 꽂이"],
    idle: "지연을 바꿔 가며 검색을 여러 번 눌러 보세요.",
    done: (t: string) => `결과 3개 · 응답 ${t}`,
  },
  en: {
    feel: {
      100: "0.1s — feels instant.",
      400: "0.4s — your flow stays unbroken (the Doherty threshold).",
      1000: "1s — a noticeable pause, but your train of thought holds.",
      3000: "3s — feels like waiting. A loading indicator is needed.",
    } as Record<number, string>,
    delay: "Response delay",
    secUnit: "s",
    search: <>Search &lsquo;umbrella&rsquo;</>,
    loading: "Loading…",
    results: ["Folding umbrella", "Long umbrella", "Umbrella stand"],
    idle: "Change the delay and press Search a few times.",
    done: (t: string) => `3 results · responded in ${t}`,
  },
};

/** 도허티 임계 체험: 응답 지연(100/400/1000/3000ms)을 골라 검색 버튼을 눌러 보며 체감 차이를 느낀다. */
export function DohertyThreshold({ locale = "ko" }: { locale?: Locale }) {
  const t = DOHERTY_TEXT[locale];
  const [delay, setDelay] = useState(400);
  const [state, setState] = useState<"idle" | "wait" | "slow" | "done">("idle");
  const [took, setTook] = useState(0);
  const timers = useTimers();

  const search = () => {
    timers.clear();
    const t0 = now();
    setState("wait");
    // 1초가 넘으면 그때 '불러오는 중'을 보인다(빠른 응답에서 깜빡이지 않게)
    if (delay > 1000) timers.after(1000, () => setState("slow"));
    timers.after(delay, () => {
      setTook(now() - t0);
      setState("done");
    });
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-end gap-3">
        <Pick
          label={t.delay}
          value={delay}
          options={DELAYS.map((d) => ({ value: d, label: d < 1000 ? `${d}ms` : `${d / 1000}${t.secUnit}` }))}
          onChange={(v) => (timers.clear(), setDelay(v), setState("idle"))}
        />
        <button type="button" className={primaryBtn} onClick={search}>
          {t.search}
        </button>
      </div>
      <div className="mt-3 min-h-28 rounded-xl bg-plate p-3" aria-busy={state === "wait" || state === "slow"}>
        {state === "slow" && <p className="text-sm font-semibold text-ink-muted">{t.loading}</p>}
        {state === "done" && (
          <ul className="space-y-1.5 text-sm font-semibold">
            {t.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        )}
        {state === "idle" && <p className="text-sm text-ink-muted">{t.idle}</p>}
      </div>
      <Live className="mt-2 font-semibold">{state === "done" ? t.done(secOf(locale)(took)) : ""}</Live>
      <p className="mt-1 text-sm text-ink-muted">{t.feel[delay]}</p>
    </div>
  );
}
