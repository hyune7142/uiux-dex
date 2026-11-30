"use client";

import { useId, useRef, useState } from "react";
import { TwoRounds } from "./Memory";
import type { Locale } from "@/lib/i18n";
import { Live, Pick, Pills, sec, won } from "./ux";
import { panel, primaryBtn, secondaryBtn } from "./ui";

const GAINS = [10000, 15000, 20000, 25000, 30000];

// 금액은 이 사전의 예(연구는 달러 내기) — 영어 화면은 달러로.
const LOSS_TEXT = {
  ko: {
    money: won,
    pick: "앞면이면 받는 돈",
    bet: (g: string) => (
      <>
        동전을 던져 앞면이면 <span className="text-accent">{g}</span> 받고, 뒷면이면 <span>10,000원</span> 내요. 하실래요?
      </>
    ),
    yes: "할래요",
    no: "안 할래요",
    said: (g: string, yes: boolean) => `${g}이면 ${yes ? "한다" : "안 한다"}고 했어요.`,
    list: "금액별 답",
    short: (g: number) => `${g / 10000}만`,
    did: "함",
    didNot: "안 함",
    min: (g: string) => `받아들인 가장 작은 금액: ${g}. `,
    hint: "금액을 바꿔 가며 답해 보세요. ",
    note: <>기댓값으로는 1만 원 넘게만 받아도 이득인데, 사람들은 대개 2만 원 안팎은 돼야 내기를 받아요 — 잃는 아픔이 약 2배로 느껴져서예요(Tversky &amp; Kahneman, 1992 — 금액은 이 사전의 예).</>,
  },
  en: {
    money: (n: number) => `$${n / 1000}`,
    pick: "Win on heads",
    bet: (g: string) => (
      <>
        Flip a coin: heads, you win <span className="text-accent">{g}</span>; tails, you pay <span>$10</span>. Will you take the bet?
      </>
    ),
    yes: "I'm in",
    no: "No thanks",
    said: (g: string, yes: boolean) => `At ${g}, you said ${yes ? "yes" : "no"}.`,
    list: "Answers by amount",
    short: (g: number) => `$${g / 1000}`,
    did: "Yes",
    didNot: "No",
    min: (g: string) => `Smallest amount you accepted: ${g}. `,
    hint: "Try answering at different amounts. ",
    note: <>On expected value, anything over $10 is a gain, yet people usually take the bet only at around $20 — because losing feels about twice as painful (Tversky &amp; Kahneman, 1992; the amounts are this dictionary&rsquo;s example).</>,
  },
};

/** 손실 회피 체험: '반반 확률로 1만 원을 잃거나 X원을 얻는' 내기를 X를 바꿔 가며 받을지 정한다. */
export function LossAversion({ locale = "ko" }: { locale?: Locale }) {
  const tx = LOSS_TEXT[locale];
  const [gain, setGain] = useState(15000);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const accepted = GAINS.filter((g) => answers[g]);
  const min = accepted.length ? Math.min(...accepted) : null;
  const answer = (yes: boolean) => setAnswers((a) => ({ ...a, [gain]: yes }));

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pick label={tx.pick} value={gain} options={GAINS.map((g) => ({ value: g, label: tx.money(g) }))} onChange={setGain} />
      <div className="mt-3 rounded-xl bg-plate p-3">
        <p className="text-base font-bold">{tx.bet(tx.money(gain))}</p>
        <div className="mt-2 flex gap-2">
          <button type="button" className={primaryBtn} onClick={() => answer(true)}>
            {tx.yes}
          </button>
          <button type="button" className={secondaryBtn} onClick={() => answer(false)}>
            {tx.no}
          </button>
        </div>
      </div>
      <Live className="mt-2 font-semibold">
        {answers[gain] === undefined ? "" : tx.said(tx.money(gain), answers[gain])}
      </Live>
      <ul className="mt-1 grid grid-cols-5 gap-1 text-center text-xs" aria-label={tx.list}>
        {GAINS.map((g) => (
          <li key={g} className="rounded-lg bg-plate px-1 py-1.5">
            <span className="block text-ink-muted tabular-nums">{tx.short(g)}</span>
            <b>{answers[g] === undefined ? "—" : answers[g] ? tx.did : tx.didNot}</b>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm">
        {min ? tx.min(tx.money(min)) : tx.hint}
        {tx.note}
      </p>
    </div>
  );
}

const POLICIES = [
  { value: "in", label: "꺼진 채 시작 (옵트인)" },
  { value: "out", label: "켜진 채 시작 (옵트아웃)" },
] as const;

const DEFAULT_TEXT = {
  ko: {
    policies: POLICIES,
    legend: "기본값",
    form: "운전면허 갱신 신청",
    donor: "장기 기증 희망자로 등록합니다",
    submit: "신청하기",
    result: (on: boolean, changed: boolean) => `등록 ${on ? "함" : "안 함"} · 기본값을 ${changed ? "바꿨어요" : "그대로 뒀어요"}`,
    optIn: "옵트인 나라 (독일)",
    optOut: "옵트아웃 나라 (오스트리아)",
    approx: "약 12%",
    note: "기증 동의율(Johnson & Goldstein, 2003). 대부분 기본값을 그대로 둬서 기본값이 곧 결과가 돼요. 광고 수신 동의처럼 사용자에게 이롭지 않은 칸을 미리 체크해 두면 속임수 설계예요.",
  },
  en: {
    policies: [
      { value: "in", label: "Starts unchecked (opt-in)" },
      { value: "out", label: "Starts checked (opt-out)" },
    ] as const,
    legend: "Default",
    form: "Driver's license renewal",
    donor: "Register me as an organ donor",
    submit: "Submit",
    result: (on: boolean, changed: boolean) =>
      `${on ? "Registered" : "Not registered"} · you ${changed ? "changed" : "kept"} the default`,
    optIn: "Opt-in country (Germany)",
    optOut: "Opt-out country (Austria)",
    approx: "About 12%",
    note: "Donation consent rates (Johnson & Goldstein, 2003). Most people leave the default as it is, so the default becomes the outcome. Pre-checking a box that doesn't benefit the user, like consent to marketing, is deceptive design.",
  },
};

/** 디폴트 효과 체험: 같은 등록 칸을 '꺼진 채/켜진 채' 시작하게 바꿔 보고, 연구의 나라별 동의율을 함께 본다. */
export function DefaultEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = DEFAULT_TEXT[locale];
  const id = useId();
  const [policy, setPolicy] = useState<"in" | "out">("in");
  const [checked, setChecked] = useState(false);
  const [submitted, setSubmitted] = useState<null | { on: boolean; changed: boolean }>(null);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills
        legend={tx.legend}
        value={policy}
        options={[...tx.policies]}
        onChange={(v) => {
          setPolicy(v);
          setChecked(v === "out");
          setSubmitted(null);
        }}
      />
      <form
        className="mt-3 rounded-xl border border-line p-3"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted({ on: checked, changed: checked !== (policy === "out") });
        }}
      >
        <p className="text-sm font-bold">{tx.form}</p>
        <label htmlFor={id} className="mt-2 flex items-center gap-2 text-sm">
          <input id={id} type="checkbox" className="size-4 accent-[var(--accent)]" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
          {tx.donor}
        </label>
        <button type="submit" className={`${primaryBtn} mt-3`}>
          {tx.submit}
        </button>
      </form>
      <Live className="mt-2 font-semibold">
        {submitted && tx.result(submitted.on, submitted.changed)}
      </Live>
      <dl className="mt-1 grid grid-cols-2 gap-2 text-center">
        <div className={`rounded-xl p-3 ${policy === "in" ? "bg-accent-soft" : "bg-plate"}`}>
          <dt className="text-xs text-ink-muted">{tx.optIn}</dt>
          <dd className="text-lg font-bold">{tx.approx}</dd>
        </div>
        <div className={`rounded-xl p-3 ${policy === "out" ? "bg-accent-soft" : "bg-plate"}`}>
          <dt className="text-xs text-ink-muted">{tx.optOut}</dt>
          <dd className="text-lg font-bold">99.98%</dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-ink-muted">
        {tx.note}
      </p>
    </div>
  );
}

const SCARCITY_TEXT = {
  ko: {
    jar: (n: number) => `쿠키가 ${n}개 든 유리 단지`,
    question: "이 쿠키, 얼마나 먹고 싶나요? (1 = 별로, 5 = 아주)",
    round10: "쿠키 10개 든 단지",
    round2: "쿠키 2개 든 단지",
    summary: (
      <>
        같은 쿠키예요. 실험에서도 2개 든 단지의 쿠키를 더 먹고 싶다고 평가했고, 10개였다가 눈앞에서 2개로 줄어들 때 가장 높게 평가했어요(Worchel 외, 1975). 화면에서는 사실인 재고·마감만 알리고, 꾸며 낸 &lsquo;품절 임박&rsquo;은 쓰지 않아요.
      </>
    ),
  },
  en: {
    jar: (n: number) => `A glass jar with ${n} cookies`,
    question: "How much do you want this cookie? (1 = not much, 5 = a lot)",
    round10: "Jar with 10 cookies",
    round2: "Jar with 2 cookies",
    summary: (
      <>
        It&rsquo;s the same cookie. In the experiment, people also rated cookies from the 2-cookie jar as more desirable, and rated them highest when the jar went from 10 to 2 right before their eyes (Worchel et al., 1975). On screen, only state stock levels and deadlines that are true, and never use a made-up &lsquo;almost sold out&rsquo;.
      </>
    ),
  },
};

function Jar({ n, locale = "ko" }: { n: number; locale?: Locale }) {
  return (
    <div role="img" aria-label={SCARCITY_TEXT[locale].jar(n)} className="mx-auto flex h-36 w-40 flex-wrap content-end justify-center gap-1 rounded-b-3xl rounded-t-lg border-4 border-line bg-surface p-2">
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className="size-7 rounded-full border-4 border-accent bg-accent-soft" />
      ))}
    </div>
  );
}

/** 희소성 효과 체험: 같은 쿠키를 10개 든 단지와 2개 든 단지에 담아 차례로 보여 주고 먹고 싶은 정도를 매긴다. */
export function ScarcityEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = SCARCITY_TEXT[locale];
  return (
    <TwoRounds
      question={tx.question}
      rounds={[
        { label: tx.round10, body: () => <Jar n={10} locale={locale} /> },
        { label: tx.round2, body: () => <Jar n={2} locale={locale} /> },
      ]}
      summary={<p>{tx.summary}</p>}
      locale={locale}
    />
  );
}

const SOCIAL_TEXT = {
  ko: {
    messages: [
      { value: "env", label: "환경 호소", text: "환경을 지켜 주세요. 수건을 다시 써 주시면 자원을 아낄 수 있어요.", result: "35.1%" },
      { value: "guests", label: "손님 대부분", text: "이 호텔 손님 대부분이 머무는 동안 수건을 다시 씁니다.", result: "44.1%" },
      { value: "room", label: "이 방 손님", text: "이 방에 묵었던 손님 대부분이 수건을 다시 썼습니다.", result: "가장 높음" },
    ],
    legend: "객실 안내문",
    sign: "욕실 수건걸이 안내",
    reuse: "수건 재사용: ",
    roomNote: " (실험 2에서 가까운 집단일수록 더 잘 먹혔어요)",
    study1: " (실험 1)",
    foot: <>Goldstein, Cialdini &amp; Griskevicius(2008)의 호텔 실험. &lsquo;남들도 한다&rsquo;는 사실이 행동을 바꿨어요. 꾸며 낸 후기·숫자는 속임수 설계예요.</>,
  },
  en: {
    messages: [
      { value: "env", label: "Environment", text: "Help save the environment. Reusing your towels helps conserve resources.", result: "35.1%" },
      { value: "guests", label: "Most guests", text: "Most guests at this hotel reuse their towels during their stay.", result: "44.1%" },
      { value: "room", label: "Guests in this room", text: "Most guests who stayed in this room reused their towels.", result: "Highest" },
    ],
    legend: "Room card",
    sign: "Bathroom towel rack card",
    reuse: "Towel reuse: ",
    roomNote: " (in study 2, the closer the group, the better it worked)",
    study1: " (study 1)",
    foot: <>The hotel experiment by Goldstein, Cialdini &amp; Griskevicius (2008). Knowing that &lsquo;others do it too&rsquo; changed behavior. Made-up reviews or numbers are deceptive design.</>,
  },
};

type MessageValue = "env" | "guests" | "room";

/** 사회적 증거 체험: 호텔 수건 안내문을 세 가지로 바꿔 보며 실험의 재사용률을 본다. */
export function SocialProof({ locale = "ko" }: { locale?: Locale }) {
  const tx = SOCIAL_TEXT[locale];
  const [msg, setMsg] = useState<MessageValue>("env");
  const m = tx.messages.find((x) => x.value === msg)!;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills legend={tx.legend} value={msg} options={tx.messages.map((x) => ({ value: x.value as MessageValue, label: x.label }))} onChange={setMsg} />
      <div className="mt-3 rounded-xl border border-line bg-surface p-4 text-center">
        <p className="text-xs font-bold text-ink-muted">{tx.sign}</p>
        <p className="mt-1 text-base font-bold">{m.text}</p>
      </div>
      <Live className="mt-2 font-semibold">
        {tx.reuse}
        {m.result}
        {msg === "room" ? tx.roomNote : tx.study1}
      </Live>
      <p className="mt-1 text-xs text-ink-muted">{tx.foot}</p>
    </div>
  );
}

const JAMS = [
  "딸기", "블루베리", "살구", "무화과", "복숭아", "자두", "사과", "유자", "귤", "포도", "체리", "라즈베리",
  "블랙베리", "망고", "키위", "배", "석류", "레몬", "오렌지", "크랜베리", "구스베리", "모과", "대추", "파인애플",
];

const JAMS_EN = [
  "Strawberry", "Blueberry", "Apricot", "Fig", "Peach", "Plum", "Apple", "Yuzu", "Tangerine", "Grape", "Cherry", "Raspberry",
  "Blackberry", "Mango", "Kiwi", "Pear", "Pomegranate", "Lemon", "Orange", "Cranberry", "Gooseberry", "Quince", "Jujube", "Pineapple",
];

const CO_TEXT = {
  ko: {
    jams: JAMS,
    sec,
    log: (pick: string | null, t: string) => (pick ? `${pick} · ${t}` : `안 삼 · ${t}`),
    kinds: "잼 종류",
    n: (v: number) => `${v}종`,
    legend: "시식대에서 잼 하나를 골라 보세요",
    buy: "이걸로 살래요",
    giveUp: "못 고르겠어요",
    dt: (k: number) => `${k}종 · 실험에선 ${k === 6 ? "멈춘 사람의 30%가 샀어요" : "멈춘 사람의 3%만 샀어요"}`,
    note: "잼 실험(Iyengar & Lepper, 2000). 다만 여러 실험을 모은 분석에서는 평균 효과가 거의 0이라, 비교가 어렵고 원하는 게 불분명할 때 잘 나타나요(Scheibehenne 외, 2010).",
  },
  en: {
    jams: JAMS_EN,
    sec: (ms: number) => `${(ms / 1000).toFixed(2)}s`,
    log: (pick: string | null, t: string) => (pick ? `${pick} · ${t}` : `Didn't buy · ${t}`),
    kinds: "Kinds of jam",
    n: (v: number) => `${v} kinds`,
    legend: "Pick one jam at the tasting booth",
    buy: "I'll take this one",
    giveUp: "I can't decide",
    dt: (k: number) => `${k} kinds · in the experiment, ${k === 6 ? "30% of those who stopped bought one" : "only 3% of those who stopped bought one"}`,
    note: "The jam experiment (Iyengar & Lepper, 2000). But a meta-analysis of many experiments found an average effect near zero — it shows up most when options are hard to compare and people don't know what they want (Scheibehenne et al., 2010).",
  },
};

/** 선택 과부하 체험: 잼 6종 또는 24종 중 하나를 고르거나 포기하고, 걸린 시간과 실험 결과를 본다. */
export function ChoiceOverload({ locale = "ko" }: { locale?: Locale }) {
  const tx = CO_TEXT[locale];
  const name = useId();
  const [n, setN] = useState(24);
  const [pick, setPick] = useState<string | null>(null);
  const [log, setLog] = useState<Record<number, string>>({});
  const t0 = useRef(0);
  const touched = useRef(false);

  const mark = () => {
    if (touched.current) return;
    touched.current = true;
    t0.current = performance.now();
  };
  const finish = (bought: boolean) => {
    const ms = performance.now() - t0.current;
    setLog((l) => ({ ...l, [n]: tx.log(bought ? pick : null, tx.sec(ms)) }));
    touched.current = false;
    setPick(null);
  };

  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <Pick label={tx.kinds} value={n} options={[6, 24].map((v) => ({ value: v, label: tx.n(v) }))} onChange={(v) => {
          setN(v);
          setPick(null);
          touched.current = false;
        }}
      />
      <fieldset className="mt-3">
        <legend className="text-base font-bold">{tx.legend}</legend>
        <div className={`mt-2 grid gap-1 ${n === 6 ? "grid-cols-3" : "grid-cols-4 sm:grid-cols-6"}`}>
          {tx.jams.slice(0, n).map((j) => (
            <label key={j} className="flex h-9 cursor-pointer items-center justify-center rounded-lg border border-line text-xs font-semibold has-checked:border-accent has-checked:bg-accent-soft has-focus-visible:outline-2 has-focus-visible:outline-accent">
              <input
                type="radio"
                name={name}
                className="sr-only"
                checked={pick === j}
                onFocus={mark}
                onChange={() => {
                  mark();
                  setPick(j);
                }}
              />
              {j}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 flex gap-2">
        <button type="button" className={primaryBtn} disabled={!pick} onClick={() => finish(true)}>
          {tx.buy}
        </button>
        <button type="button" className={secondaryBtn} onClick={() => finish(false)}>
          {tx.giveUp}
        </button>
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2 text-center">
        {[6, 24].map((k) => (
          <div key={k} className={`rounded-xl p-2 ${k === n ? "bg-accent-soft" : "bg-plate"}`}>
            <dt className="text-xs text-ink-muted">{locale === "en" ? tx.dt(k) : <>{k}종 · 실험에선 {k === 6 ? "멈춘 사람의 30%가 샀어요" : "멈춘 사람의 3%만 샀어요"}</>}</dt>
            <dd className="text-sm font-bold">{log[k] ?? "—"}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-ink-muted">
        {tx.note}
      </p>
    </div>
  );
}

const CARDS = [
  { value: "ten", label: "10칸 빈 카드", slots: 10, pre: 0 },
  { value: "bonus", label: "12칸 · 2칸 찍힘", slots: 12, pre: 2 },
] as const;

const GG_TEXT = {
  ko: {
    legend: "도장 카드",
    cards: { ten: CARDS[0].label, bonus: CARDS[1].label } as Record<"ten" | "bonus", string>,
    stamps: (slots: number, filled: number) => `도장 ${slots}칸 중 ${filled}칸 찍힘`,
    buy: "커피 사기",
    reset: "처음부터",
    free: "무료 커피를 받았어요!",
    status: (bought: number, pct: number) => `산 커피 ${bought}잔 · 무료까지 ${10 - bought}잔 · 채운 비율 ${pct}%`,
    note: "두 카드 모두 10잔을 사야 해요. 그런데 2칸이 찍힌 카드로 시작한 손님은 평균 12.7일, 빈 10칸 카드 손님은 15.6일 만에 채웠어요(Kivetz 외, 2006). 목표가 가까워 보이면 서둘러요.",
  },
  en: {
    legend: "Stamp card",
    cards: { ten: "Blank 10-stamp card", bonus: "12 stamps · 2 filled" } as Record<"ten" | "bonus", string>,
    stamps: (slots: number, filled: number) => `${filled} of ${slots} stamps filled`,
    buy: "Buy a coffee",
    reset: "Start over",
    free: "You got a free coffee!",
    status: (bought: number, pct: number) =>
      `${bought} ${bought === 1 ? "coffee" : "coffees"} bought · ${10 - bought} more for a free one · ${pct}% filled`,
    note: "Both cards need 10 coffees. Yet customers who started with the card with 2 stamps already filled finished in 12.7 days on average, versus 15.6 days for the blank 10-stamp card (Kivetz et al., 2006). When the goal looks closer, people speed up.",
  },
};

/** 목표 기울기 효과 체험: 똑같이 10잔을 사야 하는 도장 카드 두 가지(빈 10칸 / 2칸 찍힌 12칸)에 도장을 찍어 본다. */
export function GoalGradientEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = GG_TEXT[locale];
  const [card, setCard] = useState<"ten" | "bonus">("bonus");
  const [bought, setBought] = useState(0);
  const c = CARDS.find((x) => x.value === card)!;
  const filled = c.pre + bought;
  const full = filled >= c.slots;
  const pct = Math.round((filled / c.slots) * 100);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills legend={tx.legend} value={card} options={CARDS.map((x) => ({ value: x.value, label: tx.cards[x.value] }))} onChange={(v) => (setCard(v), setBought(0))} />
      <div className="mt-3 rounded-xl bg-plate p-3">
        <ol className="grid grid-cols-6 gap-1.5" aria-label={tx.stamps(c.slots, filled)}>
          {Array.from({ length: c.slots }, (_, i) => (
            <li
              key={i}
              aria-hidden="true"
              className={`grid aspect-square place-items-center rounded-full border-2 text-sm font-bold ${i < filled ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface"}`}
            >
              {i < c.pre ? "★" : i < filled ? "☕" : ""}
            </li>
          ))}
        </ol>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-surface" aria-hidden="true">
          <div className="h-full origin-left rounded-full bg-accent transition-transform motion-reduce:transition-none" style={{ transform: `scaleX(${filled / c.slots})` }} />
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button" className={primaryBtn} disabled={full} onClick={() => setBought((b) => b + 1)}>
          {tx.buy}
        </button>
        <button type="button" className={secondaryBtn} onClick={() => setBought(0)}>
          {tx.reset}
        </button>
      </div>
      <Live className="mt-2 font-semibold">
        {full ? tx.free : tx.status(bought, pct)}
      </Live>
      <p className="mt-1 text-xs text-ink-muted">
        {tx.note}
      </p>
    </div>
  );
}
