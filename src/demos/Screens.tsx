"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Seg } from "./Layouts";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

const EMPTY_TEXT = {
  ko: {
    sample: ["장보기", "택배 찾기"],
    removed: (t: string) => `'${t}'를 지웠어요`,
    allRemoved: "할 일을 모두 지웠어요 — 빈 상태가 보여요",
    legend: "상태",
    toEmpty: "빈 상태로 바꿨어요",
    filled: "할 일 2개를 채웠어요",
    empty: "빈 상태",
    full: "내용 있음",
    added: (t: string) => `'${t}'를 추가했어요`,
    newLabel: "새 할 일",
    placeholder: "예: 우유 사기",
    add: "추가",
    emptyTitle: "아직 할 일이 없어요",
    emptyBody: "오늘 할 일을 하나 적어 보세요.",
    addTodo: "할 일 추가",
    list: "할 일",
    remove: (t: string) => `${t} 지우기`,
  },
  en: {
    sample: ["Buy groceries", "Pick up a package"],
    removed: (t: string) => `Removed '${t}'`,
    allRemoved: "All to-dos removed — the empty state is showing",
    legend: "State",
    toEmpty: "Switched to the empty state",
    filled: "Added 2 to-dos",
    empty: "Empty",
    full: "With content",
    added: (t: string) => `Added '${t}'`,
    newLabel: "New to-do",
    placeholder: "e.g. Buy milk",
    add: "Add",
    emptyTitle: "No to-dos yet",
    emptyBody: "Write down one thing to do today.",
    addTodo: "Add a to-do",
    list: "To-dos",
    remove: (t: string) => `Remove ${t}`,
  },
};

/** 빈 상태: 할 일이 0개면 목록 대신 이유 + 다음 행동(추가 버튼 → 입력칸 초점). 바뀌면 role="status"로 알린다. */
export function EmptyState({ locale = "ko" }: { locale?: Locale }) {
  const tx = EMPTY_TEXT[locale];
  const id = useId();
  const [items, setItems] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const empty = items.length === 0;

  const remove = (i: number) => {
    const next = items.filter((_, k) => k !== i);
    setItems(next);
    setMsg(next.length ? tx.removed(items[i]) : tx.allRemoved);
    if (!next.length) requestAnimationFrame(() => input.current?.focus());
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend={tx.legend}
        value={empty ? "empty" : "full"}
        onChange={(v) => {
          setItems(v === "empty" ? [] : tx.sample);
          setMsg(v === "empty" ? tx.toEmpty : tx.filled);
        }}
        options={[
          ["empty", tx.empty],
          ["full", tx.full],
        ]}
      />
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const t = text.trim();
          if (!t) return;
          setItems([...items, t]);
          setText("");
          setMsg(tx.added(t));
        }}
      >
        <label htmlFor={id} className="sr-only">
          {tx.newLabel}
        </label>
        <input
          ref={input}
          id={id}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={tx.placeholder}
          className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-surface px-3 text-sm"
        />
        <button type="submit" className={primaryBtn}>
          {tx.add}
        </button>
      </form>
      <div className="mt-3 min-h-44 rounded-xl bg-plate p-3">
        {empty ? (
          <div className="flex flex-col items-center py-3 text-center">
            <div aria-hidden="true" className="grid size-12 place-items-center rounded-2xl bg-surface text-xl">
              ✓
            </div>
            <h4 className="mt-2 font-bold">{tx.emptyTitle}</h4>
            <p className="mt-1 text-xs text-ink-muted">{tx.emptyBody}</p>
            <button type="button" onClick={() => input.current?.focus()} className={`${secondaryBtn} mt-3`}>
              {tx.addTodo}
            </button>
          </div>
        ) : (
          <ul aria-label={tx.list} className="space-y-1.5">
            {items.map((t, i) => (
              <li key={`${t}-${i}`} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-sm">
                {t}
                <button type="button" aria-label={tx.remove(t)} onClick={() => remove(i)} className="rounded-md px-2 text-ink-muted hover:bg-plate">
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p role="status" className="mt-2 min-h-5 text-xs text-ink-muted">
        {msg}
      </p>
    </div>
  );
}

const ONBOARDING_TEXT = {
  ko: {
    topics: ["요리", "여행", "운동", "책", "음악"],
    steps: ["관심 주제를 골라 주세요", "알림을 받을까요?", "준비가 끝났어요"],
    home: "홈",
    skippedMsg: "안내를 건너뛰었어요. 다음 실행 때 다시 띄우지 않아요.",
    summary: (topics: string[], notify: boolean) => `관심 주제 ${topics.length ? topics.join("·") : "없음"} · 알림 ${notify ? "받음" : "안 받음"}`,
    again: "시작 안내 다시 보기",
    againNote: "실제 앱에서는 설정·도움말 안에 이 버튼을 둬요.",
    skip: "건너뛰기",
    progress: "진행",
    stepLabel: (n: number, current: boolean) => `${n}단계${current ? " (지금)" : ""}`,
    notify: "새 글 알림 받기",
    ready: "이제 앱을 써 볼까요? 설정은 언제든 바꿀 수 있어요.",
    start: "시작하기",
    next: "다음",
  },
  en: {
    topics: ["Cooking", "Travel", "Fitness", "Books", "Music"],
    steps: ["Pick the topics you like", "Turn on notifications?", "You're all set"],
    home: "Home",
    skippedMsg: "You skipped the intro. It won't show again next time you open the app.",
    summary: (topics: string[], notify: boolean) => `Topics: ${topics.length ? topics.join(", ") : "none"} · Notifications ${notify ? "on" : "off"}`,
    again: "View intro again",
    againNote: "In a real app, this button goes in settings or help.",
    skip: "Skip",
    progress: "Progress",
    stepLabel: (n: number, current: boolean) => `Step ${n}${current ? " (current)" : ""}`,
    notify: "Notify me about new posts",
    ready: "Ready to try the app? You can change settings anytime.",
    start: "Get started",
    next: "Next",
  },
};

/** 온보딩: 3단계, '1 / 3' 표시, 매 단계 건너뛰기. 단계가 바뀌면 그 단계 제목으로 초점. */
export function Onboarding({ locale = "ko" }: { locale?: Locale }) {
  const tx = ONBOARDING_TEXT[locale];
  const steps = tx.steps;
  const [step, setStep] = useState(0); // 0~2 단계, 3 = 끝(앱 화면)
  const [picked, setPicked] = useState<string[]>([]);
  const [notify, setNotify] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const go = (s: number, skip = false) => {
    moved.current = true;
    setSkipped(skip);
    setStep(s);
  };

  if (step === 3) {
    return (
      <div className={`${panel} mx-auto max-w-md`}>
        <div className="rounded-xl bg-plate p-4">
          <h4 ref={heading} tabIndex={-1} className="font-bold outline-none">
            {tx.home}
          </h4>
          <p className="mt-1 text-sm text-ink-muted">
            {skipped ? tx.skippedMsg : tx.summary(picked, notify)}
          </p>
        </div>
        <button type="button" onClick={() => go(0)} className={`${secondaryBtn} mt-3`}>
          {tx.again}
        </button>
        <p className="mt-2 text-xs text-ink-muted">{tx.againNote}</p>
      </div>
    );
  }

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex min-h-64 flex-col rounded-xl bg-plate p-4">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-ink-muted tabular-nums">
            {step + 1} / {steps.length}
          </p>
          <button type="button" onClick={() => go(3, true)} className="h-8 rounded-lg px-2 text-sm font-semibold text-ink-muted underline-offset-2 hover:underline">
            {tx.skip}
          </button>
        </div>
        <ol aria-label={tx.progress} className="mt-1 flex gap-1">
          {steps.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-accent" : "bg-line"}`}>
              <span className="sr-only">
                {tx.stepLabel(i + 1, i === step)}
              </span>
            </li>
          ))}
        </ol>
        <h4 ref={heading} tabIndex={-1} className="mt-4 text-lg font-bold outline-none">
          {steps[step]}
        </h4>
        <div className="mt-3 flex-1">
          {step === 0 && (
            <div className="flex flex-wrap gap-2">
              {tx.topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={picked.includes(t)}
                  onClick={() => setPicked(picked.includes(t) ? picked.filter((p) => p !== t) : [...picked, t])}
                  className="h-9 rounded-full border border-line bg-surface px-3 text-sm font-semibold aria-pressed:border-accent aria-pressed:bg-accent-soft"
                >
                  {t}
                </button>
              ))}
            </div>
          )}
          {step === 1 && (
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} className="size-5 accent-accent" />
              {tx.notify}
            </label>
          )}
          {step === 2 && <p className="text-sm text-ink-muted">{tx.ready}</p>}
        </div>
        <button type="button" onClick={() => go(step + 1)} className={`${primaryBtn} mt-3 self-end`}>
          {step === 2 ? tx.start : tx.next}
        </button>
      </div>
    </div>
  );
}

/** 스플래시 화면: '앱 켜기'를 누르면 고른 실행 화면이 잠깐 보이고(준비될 때까지만) 첫 화면으로 바뀐다. */
export function SplashScreen() {
  const [kind, setKind] = useState<"splash" | "launch">("splash");
  const [phase, setPhase] = useState<"off" | "loading" | "home">("off");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const launch = () => {
    clearTimeout(timer.current);
    setPhase("loading");
    timer.current = setTimeout(() => setPhase("home"), 1200);
  };

  const homeRows = (
    <div className="space-y-2 p-3">
      <div className="h-3 w-1/2 rounded bg-line" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="h-10 rounded-lg bg-plate" />
      ))}
    </div>
  );

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Seg
        legend="실행 화면"
        value={kind}
        onChange={(v) => {
          setKind(v);
          setPhase("off");
        }}
        options={[
          ["splash", "스플래시"],
          ["launch", "런치 스크린"],
        ]}
      />
      <div className="mt-3 flex items-center gap-4">
        <div aria-hidden="true" className="relative h-52 w-28 shrink-0 overflow-hidden rounded-2xl border-4 border-ink/80 bg-surface">
          {phase === "off" && <div className="grid h-full place-items-center bg-plate text-xs text-ink-muted">꺼짐</div>}
          {phase === "loading" &&
            (kind === "splash" ? (
              <div className="grid h-full place-items-center bg-accent">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent-ink text-lg font-black text-accent">모</span>
              </div>
            ) : (
              <div className="h-full bg-surface">
                <div className="h-6 border-b border-line" />
                <div className="space-y-2 p-3 opacity-60">
                  <div className="h-3 w-1/2 rounded bg-plate" />
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-10 rounded-lg border border-line" />
                  ))}
                </div>
              </div>
            ))}
          {phase === "home" && (
            <div className="h-full bg-surface">
              <div className="flex h-6 items-center border-b border-line px-2 text-[10px] font-bold">모아</div>
              {homeRows}
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <button type="button" onClick={launch} className={primaryBtn}>
            {phase === "off" ? "앱 켜기" : "다시 켜기"}
          </button>
          <p role="status" className="mt-2 min-h-16 text-xs text-ink-muted">
            {phase === "loading" && (kind === "splash" ? "로고 화면 — 앱이 준비되는 동안만 보여요." : "첫 화면과 똑같은 빈 틀 — 넘어갈 때 번쩍임이 없어요.")}
            {phase === "home" && "첫 화면이 떴어요. 남은 데이터는 이 안에서 스켈레톤으로 기다려요."}
          </p>
        </div>
      </div>
    </div>
  );
}

const DATA = {
  7: { kpi: [["매출", "1,240만", 12], ["주문", "318", 5], ["방문", "9,870", -3], ["전환율", "3.2%", 0.4]], bars: [40, 55, 48, 70, 62, 80, 74] },
  30: { kpi: [["매출", "5,120만", 8], ["주문", "1,402", -2], ["방문", "41,200", 6], ["전환율", "3.4%", 0.2]], bars: [50, 62, 45, 58, 66, 72, 60, 78, 84, 70] },
} as const;

/** 대시보드 레이아웃: 기간을 바꾸면 지표가 바뀌고 요약을 알린다. 좁은 화면이면 지표 2×2 → 그래프 → 목록 순으로 쌓인다. */
export function DashboardLayout() {
  const id = useId();
  const [period, setPeriod] = useState<7 | 30>(7);
  const [wide, setWide] = useState<"wide" | "narrow">("wide");
  const d = DATA[period];
  const isWide = wide === "wide";
  const max = Math.max(...d.bars);
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor={id} className="text-sm font-bold text-ink-muted">
          기간
        </label>
        <select id={id} value={period} onChange={(e) => setPeriod(Number(e.target.value) as 7 | 30)} className="h-9 rounded-lg border border-line bg-surface px-2 text-sm">
          <option value={7}>최근 7일</option>
          <option value={30}>최근 30일</option>
        </select>
      </div>
      <div className="mt-2">
        <Seg
          legend="화면 폭"
          value={wide}
          onChange={setWide}
          options={[
            ["wide", "넓은 화면"],
            ["narrow", "좁은 화면"],
          ]}
        />
      </div>
      <div className={`mx-auto mt-3 space-y-2 rounded-xl bg-plate p-2 ${isWide ? "" : "max-w-56"}`}>
        <ul aria-label="핵심 지표" className={`grid gap-2 ${isWide ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2"}`}>
          {d.kpi.map(([name, val, ch]) => (
            <li key={name} className="min-w-0 rounded-lg bg-surface p-2">
              <p className="text-[11px] font-semibold text-ink-muted">{name}</p>
              <p className="truncate text-sm font-bold tabular-nums">{val}</p>
              <p className="text-[11px] font-semibold tabular-nums">
                {ch >= 0 ? "▲" : "▼"} {Math.abs(ch)}%<span className="sr-only">{ch >= 0 ? " 올랐어요" : " 내렸어요"}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className={`grid gap-2 ${isWide ? "grid-cols-1 sm:grid-cols-[2fr_1fr]" : "grid-cols-1"}`}>
          <section aria-label="일별 매출" className="rounded-lg bg-surface p-2">
            <p className="text-[11px] font-semibold text-ink-muted">일별 매출</p>
            <div aria-hidden="true" className="mt-1 flex h-16 items-end gap-1">
              {d.bars.map((b, i) => (
                <div key={i} className="flex-1 rounded-t bg-accent" style={{ height: `${(b / max) * 100}%` }} />
              ))}
            </div>
            <p className="sr-only">가장 높은 날 매출 지수 {max}, 마지막 날 {d.bars.at(-1)}</p>
          </section>
          <section aria-label="처리할 주문" className="rounded-lg bg-surface p-2 text-[11px]">
            <p className="font-semibold text-ink-muted">처리할 주문</p>
            <ul className="mt-1 space-y-0.5">
              <li>#1042 배송 준비</li>
              <li>#1041 환불 요청</li>
              <li>#1039 문의 답변</li>
            </ul>
          </section>
        </div>
      </div>
      <p role="status" className="mt-2 min-h-5 text-xs text-ink-muted">
        최근 {period}일 매출 {d.kpi[0][1]}원, 지난 기간보다 {d.kpi[0][2]}% 올랐어요.
      </p>
    </div>
  );
}

const SECTIONS = ["시작하기", "앨범 만들기", "사진 올리기", "가족 초대", "자동 정리", "검색", "공유 링크", "보관함", "요금", "해지"];

/** 맨 위로 버튼: 스크롤 영역을 화면 두 장 넘게 내리면 나타나고, 누르면 맨 위로 이동 + 글 제목으로 초점. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const [screens, setScreens] = useState(1);
  const scroller = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = scroller.current!;
    const onScroll = () => {
      setShow(el.scrollTop > el.clientHeight * 2);
      setScreens(Math.floor(el.scrollTop / el.clientHeight) + 1);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    scroller.current?.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    heading.current?.focus({ preventScroll: true });
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="relative">
        <div ref={scroller} tabIndex={0} role="region" aria-label="도움말 긴 글 (스크롤)" className="h-64 overflow-y-auto rounded-xl border border-line bg-plate p-3">
          <h4 ref={heading} tabIndex={-1} className="text-lg font-bold outline-none focus-visible:outline-2 focus-visible:outline-accent">
            모아 도움말
          </h4>
          {SECTIONS.map((s, i) => (
            <div key={s} className="mt-4">
              <h5 className="text-sm font-bold">
                {i + 1}. {s}
              </h5>
              <p className="mt-1 text-xs leading-5 text-ink-muted">
                {s} 방법을 차례로 설명해요. 화면 아래 버튼을 누르고, 안내에 따라 고르면 끝나요. 막히면 고객센터에 물어보세요.
              </p>
            </div>
          ))}
        </div>
        {show && (
          <button type="button" onClick={toTop} className="absolute right-3 bottom-3 h-10 rounded-xl bg-accent px-3 text-sm font-semibold text-accent-ink shadow">
            ↑ 맨 위로
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-ink-muted tabular-nums">
        지금 {screens}번째 화면 {show ? "— 맨 위로 버튼이 나타났어요" : "· 두 화면 넘게 내리면 버튼이 나타나요"}
      </p>
    </div>
  );
}
