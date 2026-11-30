"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
const ANCHORS = [249000, 49000];
const ANCHOR_TEXT = {
  ko: {
    money: won,
    parse: (s: string) => Number(s.replace(/[^\d]/g, "")),
    head: (r: number) => `${r}회차 · 무선 헤드폰 (가격은 안 알려 줘요)`,
    askPre: "이 헤드폰, ",
    askPost: "보다 비쌀까요, 쌀까요?",
    higher: "더 비쌀 것 같다",
    lower: "더 쌀 것 같다",
    guess: "그럼 얼마일 것 같나요?",
    placeholder: "예) 100000",
    answer: "답하기",
    after: (a: string) => `기준 ${a}을 본 뒤`,
    again: "이번엔 기준 숫자를 바꿔 같은 헤드폰을 한 번 더 어림해 보세요.",
    swap: "기준 바꿔서 다시",
    summary: "같은 헤드폰인데 먼저 본 숫자 쪽으로 답이 끌려갔나요? 실험에서는 서로 다른 사람에게 다른 기준을 보여 주는데, 아무 상관 없는 숫자여도 어림이 기준 쪽으로 기울었어요(Tversky & Kahneman, 1974).",
    reset: "처음부터",
  },
  en: {
    // 영어 화면 가격: 원화의 1/1000 달러(249,000원 → $249.00). 답도 달러로 받아 같은 단위(×1000)로 담는다
    money: (n: number) => `$${(n / 1000).toFixed(2)}`,
    parse: (s: string) => Math.round(parseFloat(s.replace(/[^\d.]/g, "")) * 1000) || 0,
    head: (r: number) => `Round ${r} · Wireless headphones (the price isn't shown)`,
    askPre: "Are these headphones more or less than ",
    askPost: "?",
    higher: "Probably more",
    lower: "Probably less",
    guess: "So how much do you think they cost?",
    placeholder: "e.g. 100",
    answer: "Answer",
    after: (a: string) => `After seeing ${a}`,
    again: "Now estimate the same headphones once more with a different reference number.",
    swap: "Try again with a new reference",
    summary: "They're the same headphones — was your answer pulled toward the number you saw first? In experiments, different people are shown different anchors, and estimates lean toward the anchor even when the number is completely unrelated (Tversky & Kahneman, 1974).",
    reset: "Start over",
  },
};

/**
 * 앵커링 체험: 기준 숫자(닻)를 먼저 묻고 → 가격을 어림하게 한다. 닻을 바꿔 한 번 더 하고 두 답을 나란히 본다.
 * (원전: Tversky & Kahneman 1974 — 돌림판 숫자 10/65를 본 뒤 어림이 25%/45%로 갈렸다.)
 */
export function Anchoring({ locale = "ko" }: { locale?: Locale }) {
  const tx = ANCHOR_TEXT[locale];
  const id = useId();
  const [round, setRound] = useState(0);
  const [step, setStep] = useState<"ask" | "guess" | "result">("ask");
  const [answers, setAnswers] = useState<number[]>([]);
  const [text, setText] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const anchor = ANCHORS[round];
  const started = useRef(false);

  // 단계가 바뀌면 눌렀던 버튼이 사라지므로 초점을 다음 할 일로 옮긴다(처음 열 때는 옮기지 않음)
  useEffect(() => {
    if (!started.current) return void (started.current = true);
    if (step === "guess") input.current?.focus();
    else box.current?.focus();
  }, [step, round]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const n = tx.parse(text);
    if (!n) return input.current?.focus();
    setAnswers((a) => [...a, n]);
    setText("");
    setStep("result");
  };
  const next = () => {
    setRound(1);
    setStep("ask");
  };
  const reset = () => {
    setRound(0);
    setAnswers([]);
    setStep("ask");
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-xs font-bold text-ink-muted">
        {tx.head(round + 1)}
      </p>
      <div ref={box} tabIndex={-1} className="outline-none">
        {step === "ask" && (
          <div className="mt-2">
            <p className="text-base font-bold">
              {tx.askPre}<span className="text-accent">{tx.money(anchor)}</span>{tx.askPost}
            </p>
            <div className="mt-3 flex gap-2">
              <button type="button" className={secondaryBtn} onClick={() => setStep("guess")}>
                {tx.higher}
              </button>
              <button type="button" className={secondaryBtn} onClick={() => setStep("guess")}>
                {tx.lower}
              </button>
            </div>
          </div>
        )}
        {step === "guess" && (
          <form onSubmit={submit} className="mt-2">
            <label htmlFor={id} className="block text-base font-bold">
              {tx.guess}
            </label>
            <div className="mt-2 flex gap-2">
              <input
                ref={input}
                id={id}
                inputMode={locale === "en" ? "decimal" : "numeric"}
                placeholder={tx.placeholder}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted"
              />
              <button type="submit" className={primaryBtn}>
                {tx.answer}
              </button>
            </div>
          </form>
        )}
        {step === "result" && (
          <div className="mt-2">
            <dl className="grid grid-cols-2 gap-2 text-center">
              {answers.map((a, i) => (
                <div key={i} className="rounded-xl bg-plate p-3">
                  <dt className="text-xs text-ink-muted">{tx.after(tx.money(ANCHORS[i]))}</dt>
                  <dd className="text-lg font-bold tabular-nums">{tx.money(a)}</dd>
                </div>
              ))}
            </dl>
            {round === 0 ? (
              <>
                <p className="mt-3 text-sm">{tx.again}</p>
                <button type="button" className={`${primaryBtn} mt-2`} onClick={next}>
                  {tx.swap}
                </button>
              </>
            ) : (
              <>
                <p className="mt-3 text-sm">{tx.summary}</p>
                <button type="button" className={`${secondaryBtn} mt-2`} onClick={reset}>
                  {tx.reset}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const FRAMING_TEXT = {
  ko: {
    frames: [
      { label: "살코기 75%", sub: "다진 소고기 500g" },
      { label: "지방 25%", sub: "다진 소고기 500g" },
    ],
    question: "얼마나 건강해 보이나요? (1 = 전혀, 5 = 아주)",
    next: "다음 상품",
    result: "결과 보기",
    score: (n: number | null) => `${n}점`,
    summary: "둘은 같은 고기예요 — 살코기 75%면 지방 25%. 실험에서도 ‘살코기 75%’라고 했을 때 더 좋게 평가했어요(Levin & Gaeth, 1988).",
    reset: "처음부터",
  },
  en: {
    frames: [
      { label: "75% lean", sub: "Ground beef, 500 g" },
      { label: "25% fat", sub: "Ground beef, 500 g" },
    ],
    question: "How healthy does it look? (1 = not at all, 5 = very)",
    next: "Next product",
    result: "See results",
    score: (n: number | null) => `${n} / 5`,
    summary: "They're the same meat — 75% lean means 25% fat. In the experiment too, people rated it better when it was described as ‘75% lean’ (Levin & Gaeth, 1988).",
    reset: "Start over",
  },
};
const SCALE = ["1", "2", "3", "4", "5"];

/** 프레이밍 체험: 같은 고기를 '살코기 75%'와 '지방 25%'로 차례로 보여 주고 점수를 매기게 한 뒤 나란히 본다. */
export function FramingEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = FRAMING_TEXT[locale];
  const id = useId();
  const result = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const [scores, setScores] = useState<(number | null)[]>([null, null]);
  const done = round === 2;
  const f = tx.frames[Math.min(round, 1)];

  const pick = (v: number) => setScores((s) => s.map((x, i) => (i === round ? v : x)));

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      {!done ? (
        <>
          <p className="text-xs font-bold text-ink-muted">{round + 1} / 2</p>
          <div className="mt-2 flex items-center gap-3 rounded-xl bg-plate p-3">
            <span className="grid size-12 place-items-center rounded-lg bg-surface text-2xl" aria-hidden="true">
              🥩
            </span>
            <div>
              <p className="text-lg font-bold">{f.label}</p>
              <p className="text-xs text-ink-muted">{f.sub}</p>
            </div>
          </div>
          <fieldset className="mt-3">
            <legend className="text-sm font-bold">{tx.question}</legend>
            <div className="mt-2 flex gap-1 rounded-xl bg-plate p-1">
              {SCALE.map((s, i) => (
                <label
                  key={s}
                  className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold text-ink-muted has-checked:bg-surface has-checked:text-ink has-checked:shadow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
                >
                  <input
                    type="radio"
                    name={`${id}-r${round}`}
                    className="sr-only"
                    checked={scores[round] === i + 1}
                    onChange={() => pick(i + 1)}
                  />
                  {s}
                </label>
              ))}
            </div>
          </fieldset>
          <button type="button" className={`${primaryBtn} mt-3`} disabled={scores[round] === null} onClick={() => {
              setRound(round + 1);
              if (round === 1) requestAnimationFrame(() => result.current?.focus());
            }}>
            {round === 0 ? tx.next : tx.result}
          </button>
        </>
      ) : (
        <div ref={result} tabIndex={-1} className="outline-none">
          <dl className="grid grid-cols-2 gap-2 text-center">
            {tx.frames.map((fr, i) => (
              <div key={fr.label} className="rounded-xl bg-plate p-3">
                <dt className="text-xs text-ink-muted">‘{fr.label}’</dt>
                <dd className="text-lg font-bold">{tx.score(scores[i])}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm">{tx.summary}</p>
          <button
            type="button"
            className={`${secondaryBtn} mt-2`}
            onClick={() => {
              setScores([null, null]);
              setRound(0);
            }}
          >
            {tx.reset}
          </button>
        </div>
      )}
    </div>
  );
}
