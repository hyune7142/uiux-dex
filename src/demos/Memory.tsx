"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { Live, Scale, useFocusOnChange, useTimers } from "./ux";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// TwoRounds 공용 글자(영어 화면만 locale="en"을 넘긴다)
const TWO_ROUNDS_TEXT = {
  ko: {
    next: "다음",
    result: "결과 보기",
    score: (n: number | null) => `${n}점`,
    order: "이 사전의 체험은 두 화면을 늘 같은 차례(1 → 2)로 보여 줘서, 보는 차례도 점수에 섞여요.",
    reset: "처음부터",
  },
  en: {
    next: "Next",
    result: "See results",
    score: (n: number | null) => `${n} ${n === 1 ? "pt" : "pts"}`,
    order: "This dictionary's demo always shows the two screens in the same order (1 → 2), so the viewing order also affects the scores.",
    reset: "Start over",
  },
};

/** 두 가지를 차례로 보여 주고 1~5점을 매기게 한 뒤 나란히 비교하는 공용 틀 */
export function TwoRounds({
  question,
  rounds,
  ready = () => true,
  summary,
  locale = "ko",
}: {
  question: string;
  rounds: { label: string; body: (onReady: () => void) => ReactNode }[];
  ready?: (round: number) => boolean;
  summary: ReactNode;
  locale?: Locale;
}) {
  const ft = TWO_ROUNDS_TEXT[locale];
  const [round, setRound] = useState(0);
  const [scores, setScores] = useState<(number | null)[]>([null, null]);
  const [canRate, setCanRate] = useState(false);
  const box = useFocusOnChange(round);
  const done = round === 2;
  const r = rounds[Math.min(round, 1)];
  const rateOk = canRate || ready(round);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div ref={box} tabIndex={-1} className="outline-none">
        {!done ? (
          <>
            <p className="text-xs font-bold text-ink-muted">
              {round + 1} / 2 · {r.label}
            </p>
            <div className="mt-2">{r.body(() => setCanRate(true))}</div>
            {rateOk && (
              <div className="mt-3">
                <Scale legend={question} value={scores[round]} onChange={(v) => setScores((s) => s.map((x, i) => (i === round ? v : x)))} />
                <button
                  type="button"
                  className={`${primaryBtn} mt-3`}
                  disabled={scores[round] === null}
                  onClick={() => {
                    setCanRate(false);
                    setRound(round + 1);
                  }}
                >
                  {round === 0 ? ft.next : ft.result}
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <dl className="grid grid-cols-2 gap-2 text-center">
              {rounds.map((x, i) => (
                <div key={x.label} className="rounded-xl bg-plate p-3">
                  <dt className="text-xs text-ink-muted">{x.label}</dt>
                  <dd className="text-lg font-bold">{ft.score(scores[i])}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-3 text-sm">{summary}</div>
            <p className="mt-2 text-xs text-ink-muted">{ft.order}</p>
            <button
              type="button"
              className={`${secondaryBtn} mt-2`}
              onClick={() => {
                setScores([null, null]);
                setRound(0);
              }}
            >
              {ft.reset}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

// 4초 동안의 진행률(0~1). 끝에서 멈칫: 1.6초에 90%까지 달려가 남은 10%를 2.4초 동안. 끝에서 빨라짐: 그 반대.
const CURVES = {
  stall: (t: number) => (t < 1.6 ? (t / 1.6) * 0.9 : 0.9 + ((t - 1.6) / 2.4) * 0.1),
  rush: (t: number) => (t < 2.4 ? (t / 2.4) * 0.4 : 0.4 + ((t - 2.4) / 1.6) * 0.6),
};

const PE_TEXT = {
  ko: {
    uploading: "파일을 올리는 중이에요 (4초)",
    progress: "올리기 진행",
    ready: "준비",
    done: "끝났어요",
    start: "기다림 시작",
    question: "얼마나 길게 느껴졌나요? (1 = 짧다, 5 = 길다)",
    stall: "끝에서 멈칫",
    rush: "끝에서 빨라짐",
    summary: "둘 다 정확히 4초였어요. 기억은 전체 길이보다 절정과 끝으로 남아서, 끝에서 멈칫한 쪽을 더 길게 느끼기 쉬워요. 찬물 실험에서는 32명 중 22명이 고통이 더 긴 대신 끝이 덜 아팠던 쪽을 다시 하겠다고 골랐어요(Kahneman 외, 1993).",
  },
  en: {
    uploading: "Uploading a file (4 seconds)",
    progress: "Upload progress",
    ready: "Ready",
    done: "Done",
    start: "Start waiting",
    question: "How long did it feel? (1 = short, 5 = long)",
    stall: "Stalls at the end",
    rush: "Speeds up at the end",
    summary: "Both took exactly 4 seconds. Memory keeps the peak and the end rather than the total length, so the one that stalled at the end tends to feel longer. In the cold-water experiment, 22 of 32 people chose to repeat the experience whose pain lasted longer but ended less painfully (Kahneman et al., 1993).",
  },
};

function Wait({ curve, onDone, locale = "ko" }: { curve: keyof typeof CURVES; onDone: () => void; locale?: Locale }) {
  const tx = PE_TEXT[locale];
  const [p, setP] = useState<number | null>(null);
  const raf = useRef(0);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const start = () => {
    const t0 = performance.now();
    const tick = () => {
      const t = Math.min(4, (performance.now() - t0) / 1000);
      setP(CURVES[curve](t));
      if (t < 4) raf.current = requestAnimationFrame(tick);
      else doneRef.current();
    };
    tick();
  };
  const pct = Math.round((p ?? 0) * 100);
  return (
    <div>
      <p className="text-base font-bold">{tx.uploading}</p>
      <div
        role="progressbar"
        aria-label={tx.progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        className="mt-2 h-4 overflow-hidden rounded-full bg-plate"
      >
        <div className="h-full origin-left rounded-full bg-accent" style={{ transform: `scaleX(${p ?? 0})` }} />
      </div>
      <p className="mt-1 text-sm text-ink-muted tabular-nums">{p === null ? tx.ready : p >= 1 ? tx.done : `${pct}%`}</p>
      {p === null && (
        <button type="button" className={`${primaryBtn} mt-2`} onClick={start}>
          {tx.start}
        </button>
      )}
    </div>
  );
}

/** 피크엔드 법칙 체험: 똑같이 4초 걸리는 올리기를 '끝에서 멈칫'·'끝에서 빨라짐' 두 가지로 겪고 길게 느낀 정도를 매긴다. */
export function PeakEndRule({ locale = "ko" }: { locale?: Locale }) {
  const tx = PE_TEXT[locale];
  return (
    <TwoRounds
      locale={locale}
      question={tx.question}
      ready={() => false}
      rounds={[
        { label: tx.stall, body: (onReady) => <Wait key="stall" curve="stall" onDone={onReady} locale={locale} /> },
        { label: tx.rush, body: (onReady) => <Wait key="rush" curve="rush" onDone={onReady} locale={locale} /> },
      ]}
      summary={<p>{tx.summary}</p>}
    />
  );
}

const VR_TEXT = {
  ko: {
    words: ["연필", "의자", "창문", "구름", "달력", "가방", "시계", "우유"],
    lures: ["컵", "신발", "바다", "열쇠"],
    odd: "달력",
    oddToggle: "하나만 다르게 보이기",
    show: "단어 3초 보기",
    listLabel: "외울 단어",
    marked: " (다르게 표시됨)",
    recall: "방금 본 단어를 모두 고르세요",
    check: "확인",
    score: (hits: number, odd: string, got: boolean): ReactNode => (
      <>
        8개 중 {hits}개를 맞혔어요. &lsquo;{odd}&rsquo;는 {got ? "기억했어요" : "놓쳤어요"}.
      </>
    ),
    withOdd: "'달력'만 색이 달랐어요. 비슷한 것들 사이에서 하나만 다르면 그것이 기억에 남기 쉬워요. 이번엔 '하나만 다르게 보이기'를 끄고 해 보세요.",
    withoutOdd: "이번엔 모두 같은 모양이었어요. '하나만 다르게 보이기'를 켰을 때와 '달력'을 떠올린 정도를 비교해 보세요.",
    idle: "단어 8개를 3초 동안 보여 드려요. 그다음 기억나는 단어를 고르세요.",
  },
  en: {
    words: ["pencil", "chair", "window", "cloud", "calendar", "bag", "clock", "milk"],
    lures: ["cup", "shoes", "sea", "key"],
    odd: "calendar",
    oddToggle: "Make just one look different",
    show: "See the words for 3 seconds",
    listLabel: "Words to remember",
    marked: " (shown differently)",
    recall: "Pick every word you just saw",
    check: "Check",
    score: (hits: number, odd: string, got: boolean): ReactNode => `You got ${hits} of 8. You ${got ? "remembered" : "missed"} ‘${odd}’.`,
    withOdd: "Only 'calendar' was a different color. When one thing differs among similar ones, it tends to stick in memory. Now try it with 'Make just one look different' turned off.",
    withoutOdd: "This time they all looked the same. Compare how well you recalled 'calendar' with the round where 'Make just one look different' was on.",
    idle: "You'll see 8 words for 3 seconds. Then pick the words you remember.",
  },
};

/** 폰 레스토프 효과 체험: 단어 8개를 3초 보여 주고(하나만 다르게 할지 고를 수 있음) 기억나는 단어를 고르게 한다. */
export function VonRestorffEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = VR_TEXT[locale];
  const WORDS = tx.words;
  const LURES = tx.lures;
  const ODD = tx.odd;
  const CHOICES = [...WORDS.slice(0, 4), LURES[0], WORDS[4], LURES[1], WORDS[5], LURES[2], WORDS[6], LURES[3], WORDS[7]];

  const [odd, setOdd] = useState(true);
  const [step, setStep] = useState<"idle" | "show" | "recall" | "result">("idle");
  const [picked, setPicked] = useState<string[]>([]);
  const timers = useTimers();
  const box = useFocusOnChange(step);

  const show = () => {
    timers.clear();
    setPicked([]);
    setStep("show");
    timers.after(3000, () => setStep("recall"));
  };
  const hits = picked.filter((w) => WORDS.includes(w)).length;

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={odd} onChange={(e) => (timers.clear(), setOdd(e.target.checked), setStep("idle"))} />
          {tx.oddToggle}
        </label>
        <button type="button" className={primaryBtn} onClick={show} disabled={step === "show"}>
          {tx.show}
        </button>
      </div>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {step === "show" && (
          <ul className="grid grid-cols-4 gap-1.5" aria-label={tx.listLabel}>
            {WORDS.map((w) => (
              <li
                key={w}
                className={`rounded-lg py-3 text-center text-base font-semibold ${odd && w === ODD ? "bg-accent text-accent-ink font-extrabold" : "bg-plate"}`}
              >
                {w}
                {odd && w === ODD && <span className="sr-only">{tx.marked}</span>}
              </li>
            ))}
          </ul>
        )}
        {step === "recall" && (
          <fieldset>
            <legend className="text-base font-bold">{tx.recall}</legend>
            <div className="mt-2 grid grid-cols-3 gap-1.5 sm:grid-cols-4">
              {CHOICES.map((w) => (
                <label key={w} className="flex h-10 items-center gap-2 rounded-lg border border-line px-2 text-sm font-semibold has-checked:border-accent has-checked:bg-accent-soft">
                  <input
                    type="checkbox"
                    className="size-4 accent-[var(--accent)]"
                    checked={picked.includes(w)}
                    onChange={(e) => setPicked((p) => (e.target.checked ? [...p, w] : p.filter((x) => x !== w)))}
                  />
                  {w}
                </label>
              ))}
            </div>
            <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setStep("result")}>
              {tx.check}
            </button>
          </fieldset>
        )}
        {step === "result" && (
          <div className="text-sm">
            <p className="text-base font-bold">{tx.score(hits, ODD, picked.includes(ODD))}</p>
            <p className="mt-2">
              {odd
                ? tx.withOdd
                : tx.withoutOdd}
            </p>
          </div>
        )}
        {step === "idle" && <p className="text-sm text-ink-muted">{tx.idle}</p>}
      </div>
    </div>
  );
}

const TASKS = ["이름 적기", "이메일 확인", "사진 올리기", "관심사 고르기", "알림 설정"];

const TASKS_EN = ["Add your name", "Verify your email", "Upload a photo", "Pick your interests", "Set up notifications"];

const ZE_TEXT = {
  ko: {
    tasks: TASKS,
    toggle: <>다시 열면 &lsquo;이어서 하기&rsquo; 카드 보이기</> as ReactNode,
    complete: "프로필 완성 ",
    doIt: "하기",
    reopen: "앱 닫고 다시 열기",
    home: "홈",
    profile: "프로필 ",
    left: " · 남은 일: ",
    resume: "이어서 하기",
    hidden: "(하다 만 일이 어디 있는지 안 보여요)",
    full: "프로필을 모두 채웠어요.",
    back: "할 일 목록으로",
    remaining: (n: number) => `남은 일 ${n}개`,
    allDone: "모두 끝냈어요",
    note: <>끊긴 일이 &lsquo;더 잘 기억된다&rsquo;는 주장은 근거가 약해요. 대신 끊긴 일을 보여 주면 이어서 끝내려는 경향은 꾸준히 확인됐어요(Ghibellini &amp; Meier, 2025). 그만둘 수 있게 숨기기도 함께 두세요.</> as ReactNode,
    reset: "처음 상태로",
  },
  en: {
    tasks: TASKS_EN,
    toggle: "Show a ‘Continue’ card when the app is reopened" as ReactNode,
    complete: "Profile complete ",
    doIt: "Do it",
    reopen: "Close and reopen the app",
    home: "Home",
    profile: "Profile ",
    left: " · Left: ",
    resume: "Continue",
    hidden: "(You can't see where your unfinished tasks are)",
    full: "Your profile is complete.",
    back: "Back to the task list",
    remaining: (n: number) => `${n} ${n === 1 ? "task" : "tasks"} left`,
    allDone: "All done",
    note: "The claim that interrupted tasks are ‘remembered better’ has weak evidence. But the tendency to resume and finish interrupted tasks when they're shown has held up consistently (Ghibellini & Meier, 2025). Put a way to hide them alongside, so people can stop." as ReactNode,
    reset: "Reset",
  },
};

/** 자이가르닉(·오브샨키나) 체험: 프로필 할 일 중 일부를 끝내고 '앱 다시 열기'를 누르면, 하다 만 일을 이어 하기 카드로 보여 줄지 비교한다. */
export function ZeigarnikEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = ZE_TEXT[locale];
  const TASKS = tx.tasks;
  const [done, setDone] = useState<string[]>(TASKS.slice(0, 3));
  const [resume, setResume] = useState(true);
  const [view, setView] = useState<"tasks" | "home">("tasks");
  const box = useFocusOnChange(view);
  const left = TASKS.filter((t) => !done.includes(t));

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label className="flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" className="size-4 accent-[var(--accent)]" checked={resume} onChange={(e) => setResume(e.target.checked)} />
        {tx.toggle}
      </label>
      <div ref={box} tabIndex={-1} className="mt-3 outline-none">
        {view === "tasks" ? (
          <>
            <p className="text-base font-bold">
              {tx.complete}{done.length}/{TASKS.length}
            </p>
            <ul className="mt-2 divide-y divide-line rounded-xl border border-line">
              {TASKS.map((t) => (
                <li key={t} className="flex items-center gap-2 px-3 py-2 text-sm">
                  <span aria-hidden="true">{done.includes(t) ? "✔" : "○"}</span>
                  <span className={`flex-1 ${done.includes(t) ? "text-ink-muted line-through" : "font-semibold"}`}>{t}</span>
                  {!done.includes(t) && (
                    <button type="button" className="h-8 rounded-lg border border-line px-2 text-xs font-semibold" onClick={() => setDone((d) => [...d, t])}>
                      {tx.doIt}
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setView("home")}>
              {tx.reopen}
            </button>
          </>
        ) : (
          <>
            <p className="text-base font-bold">{tx.home}</p>
            {resume && left.length > 0 ? (
              <div className="mt-2 rounded-xl bg-accent-soft p-3">
                <p className="text-sm font-bold">
                  {tx.profile}{done.length}/{TASKS.length}{tx.left}{left.join(", ")}
                </p>
                <button type="button" className={`${primaryBtn} mt-2`} onClick={() => setView("tasks")}>
                  {tx.resume}
                </button>
              </div>
            ) : (
              <p className="mt-2 rounded-xl bg-plate p-3 text-sm text-ink-muted">{left.length ? tx.hidden : tx.full}</p>
            )}
            <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setView("tasks")}>
              {tx.back}
            </button>
          </>
        )}
      </div>
      <Live className="mt-2 text-ink-muted">
        {left.length ? tx.remaining(left.length) : tx.allDone}
      </Live>
      <p className="mt-1 text-xs text-ink-muted">
        {tx.note}
      </p>
      {done.length === TASKS.length && (
        <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => setDone(TASKS.slice(0, 3))}>
          {tx.reset}
        </button>
      )}
    </div>
  );
}

const AU_TEXT = {
  ko: {
    rows: ["이름", "이메일", "비밀번호"],
    tidyAlt: "정돈된 가입 양식: 칸 세 개가 왼쪽 끝에 맞춰 같은 간격으로 놓이고, 아래에 폭 전체 가입 버튼",
    messyAlt: "엉성한 가입 양식: 같은 칸 세 개가 들쭉날쭉한 위치와 간격, 서로 다른 글자 크기로 놓이고, 가입 버튼이 한쪽에 치우침",
    signUp: "가입하기",
    question: "얼마나 쓰기 쉬워 보이나요? (1 = 어렵다, 5 = 쉽다)",
    messy: "엉성한 겉모습",
    tidy: "정돈된 겉모습",
    summary: "두 양식은 칸도 순서도 버튼도 같아요. 달라진 건 정렬·간격·글자 크기뿐인데, 사람들은 보기 좋은 쪽을 더 쓰기 쉽다고 평가해요(Kurosu & Kashimura, 1995). 그래서 사용성 시험에서는 ‘보기 좋다’는 말보다 실제로 과제를 끝냈는지를 봐요.",
  },
  en: {
    rows: ["Name", "Email", "Password"],
    tidyAlt: "Tidy sign-up form: three fields aligned to the left edge with even spacing, and a full-width sign-up button below",
    messyAlt: "Sloppy sign-up form: the same three fields at uneven positions and spacing with different type sizes, and the sign-up button pushed to one side",
    signUp: "Sign up",
    question: "How easy does it look to use? (1 = hard, 5 = easy)",
    messy: "Sloppy look",
    tidy: "Tidy look",
    summary: "The two forms have the same fields, order and button. Only the alignment, spacing and type sizes differ, yet people rate the better-looking one as easier to use (Kurosu & Kashimura, 1995). That's why usability tests look at whether people actually finished the task, not at comments like ‘it looks nice’.",
  },
};

function FormMock({ tidy, locale = "ko" }: { tidy: boolean; locale?: Locale }) {
  const tx = AU_TEXT[locale];
  // 같은 칸·같은 순서. 정돈: 왼쪽 끝 맞춤·일정 간격·글자 크기 2단계. 엉성: 들쭉날쭉한 간격·정렬·크기.
  const rows = tx.rows;
  return (
    <div
      role="img"
      aria-label={tidy ? tx.tidyAlt : tx.messyAlt}
      className="rounded-xl border border-line bg-surface p-3"
    >
      {rows.map((r, i) =>
        tidy ? (
          <div key={r} className="mb-3">
            <p className="text-xs font-bold text-ink-muted">{r}</p>
            <div className="mt-1 h-9 rounded-lg border border-line bg-surface" />
          </div>
        ) : (
          <div key={r} className="mb-1.5" style={{ marginLeft: [0, 22, 8][i], width: ["92%", "70%", "84%"][i] }}>
            <p className={["text-sm font-bold", "text-[11px]", "text-base font-semibold"][i]}>{r}:</p>
            <div className={["h-7 rounded-none border-2", "h-10 rounded-xl border", "h-8 rounded-md border"][i] + " border-line bg-plate"} />
          </div>
        ),
      )}
      <div className={tidy ? "h-10 rounded-xl bg-accent text-center text-sm leading-10 font-bold text-accent-ink" : "ml-auto h-8 w-24 rounded-sm bg-accent text-center text-xs leading-8 text-accent-ink"}>{tx.signUp}</div>
    </div>
  );
}

/** 심미적 사용성 효과 체험: 칸·순서·동작이 같은 가입 양식을 '엉성한'·'정돈된' 겉모습으로 보여 주고 쓰기 쉬워 보이는 정도를 매긴다. */
export function AestheticUsabilityEffect({ locale = "ko" }: { locale?: Locale }) {
  const tx = AU_TEXT[locale];
  return (
    <TwoRounds
      locale={locale}
      question={tx.question}
      rounds={[
        { label: tx.messy, body: () => <FormMock tidy={false} locale={locale} /> },
        { label: tx.tidy, body: () => <FormMock tidy locale={locale} /> },
      ]}
      summary={<p>{tx.summary}</p>}
    />
  );
}

