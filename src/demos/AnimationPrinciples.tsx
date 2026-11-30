"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Controls, ReducedNote, Select } from "./MotionMore";
import { Live } from "./ux";
import { secondaryBtn } from "./ui";

// T-19 애니메이션 원칙: 원칙을 켜고 끄며 같은 움직임을 비교한다. 공용 규칙대로 고르면 바로 재생하고,
// 움직임 줄이기 설정이면 저절로 재생하지 않고 누를 때만 보여 준다.

const caption = "text-sm font-medium text-ink-muted";
const note = "mt-2 text-xs text-ink-muted";
const stage = "mt-2 rounded-xl bg-surface p-3";

/** 처음 한 번 저절로 재생(움직임 줄이기면 안 함) */
function useAutoPlay(play: () => void) {
  const reduced = useReducedMotion();
  const fn = useRef(play);
  useEffect(() => {
    fn.current = play;
  });
  useEffect(() => {
    if (!reduced) fn.current();
  }, [reduced]);
}

/* ───────── 애니메이션 12원칙: 원칙을 켜고 끄는 공 ───────── */

const BALL_OPTS = [
  { key: "anticipation", label: "예비 동작 (출발 전 뒤로)" },
  { key: "slow", label: "슬로우 인·아웃" },
  { key: "arc", label: "아크 (휜 길)" },
  { key: "squash", label: "스쿼시 앤 스트레치" },
] as const;
type BallKey = (typeof BALL_OPTS)[number]["key"];

const BALL_TEXT = {
  ko: {
    labels: Object.fromEntries(BALL_OPTS.map((o) => [o.key, o.label])) as Record<BallKey, string>,
    legend: "켤 원칙",
    replay: "다시 재생",
    count: (n: number) => `켠 원칙 ${n}개 · 1400ms`,
    note: "원칙을 모두 끄면 공이 직선·같은 빠르기로 미끄러져 기계처럼 보여요. 이 사전의 체험 — 12원칙 중 움직임 한 번으로 보일 수 있는 네 가지만 골랐어요.",
  },
  en: {
    labels: {
      anticipation: "Anticipation (back up before leaving)",
      slow: "Slow in and slow out",
      arc: "Arcs (a curved path)",
      squash: "Squash and stretch",
    } as Record<BallKey, string>,
    legend: "Principles to turn on",
    replay: "Replay",
    count: (n: number) => `${n} principle${n === 1 ? "" : "s"} on · 1400ms`,
    note: "Turn every principle off and the ball slides in a straight line at one speed, looking mechanical. This dictionary's demo picks only the four of the 12 principles that a single movement can show.",
  },
};

/** 켠 원칙으로 공의 키프레임을 만든다 */
export function ballFrames(on: Record<BallKey, boolean>): Keyframe[] {
  const t = (x: number, y: number, sx = 1, sy = 1) => `translate(${x}px, ${y}px) scale(${sx}, ${sy})`;
  const frames: Keyframe[] = [{ offset: 0, transform: t(0, 0) }];
  if (on.anticipation) frames.push({ offset: 0.2, transform: on.squash ? t(-14, 0, 1.15, 0.85) : t(-14, 0) });
  frames.push({ offset: on.anticipation ? 0.6 : 0.5, transform: on.squash ? t(100, on.arc ? -60 : 0, 0.88, 1.14) : t(100, on.arc ? -60 : 0) });
  if (on.squash) frames.push({ offset: 0.9, transform: t(200, 0, 1.25, 0.75) });
  frames.push({ offset: 1, transform: t(200, 0) });
  return frames;
}

export function AnimationPrinciples({ locale = "ko" }: { locale?: Locale }) {
  const tx = BALL_TEXT[locale];
  const [on, setOn] = useState<Record<BallKey, boolean>>({ anticipation: true, slow: true, arc: true, squash: true });
  const ball = useRef<HTMLSpanElement>(null);
  const play = (o = on) => {
    const el = ball.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(ballFrames(o), { duration: 1400, easing: o.slow ? "ease-in-out" : "linear", fill: "both" });
  };
  useAutoPlay(play);
  const count = Object.values(on).filter(Boolean).length;
  return (
    <div>
      <fieldset>
        <legend className="text-sm font-bold text-ink-muted">{tx.legend}</legend>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-2">
          {BALL_OPTS.map((o) => (
            <label key={o.key} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={on[o.key]}
                onChange={(e) => {
                  const next = { ...on, [o.key]: e.target.checked };
                  setOn(next);
                  play(next);
                }}
                className="size-4 accent-[var(--accent)]"
              />
              {tx.labels[o.key]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-3">
        <button type="button" className={secondaryBtn} onClick={() => play()}>
          {tx.replay}
        </button>
      </div>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption} data-count={count}>
          {tx.count(count)}
        </figcaption>
        <div className={stage}>
          <div className="relative mx-auto h-[110px] w-[240px]">
            <span aria-hidden="true" className="absolute right-0 bottom-0 left-0 h-px bg-line" />
            <span ref={ball} data-ball aria-hidden="true" className="absolute bottom-0 left-2 size-6 origin-bottom rounded-full bg-accent" />
          </div>
        </div>
      </figure>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 스쿼시 앤 스트레치: 누르면 눌리는 버튼 ───────── */

const SQUASH = [
  { value: "none", label: "없음", sx: 1, sy: 1 },
  { value: "subtle", label: "살짝 (가로 1.04 · 세로 0.94)", sx: 1.04, sy: 0.94 },
  { value: "heavy", label: "과함 (가로 1.25 · 세로 0.7)", sx: 1.25, sy: 0.7 },
  { value: "shrink", label: "부피 안 지킴 (둘 다 0.9)", sx: 0.9, sy: 0.9 },
];

const SQUASH_TEXT = {
  ko: {
    labels: Object.fromEntries(SQUASH.map((s) => [s.value, s.label])) as Record<string, string>,
    shape: "누를 때 모양",
    caption: "버튼을 꾹 눌러 보세요 (Space를 누르고 있어도 돼요)",
    pay: "결제하기",
    pressed: (n: number) => `눌렀어요 ${n}번`,
    reduced: "움직임 줄이기 설정이라 모양은 바꾸지 않아요.",
    note: "IxDF: 늘이면 가늘어지고 눌리면 넓어지게 — 부피를 지키는 것이 핵심. '부피 안 지킴'은 눌린다기보다 멀어지는 것처럼 보여요(이 사전의 설명).",
  },
  en: {
    labels: {
      none: "None",
      subtle: "Subtle (width 1.04 · height 0.94)",
      heavy: "Too much (width 1.25 · height 0.7)",
      shrink: "Doesn't keep volume (both 0.9)",
    } as Record<string, string>,
    shape: "Shape when pressed",
    caption: "Press and hold the button (holding Space works too)",
    pay: "Pay now",
    pressed: (n: number) => `Pressed ${n} time${n === 1 ? "" : "s"}`,
    reduced: "Reduce motion is on, so the shape doesn't change.",
    note: "IxDF: stretch it and it gets thinner, squash it and it gets wider — keeping the volume is the key. 'Doesn't keep volume' looks less like being pressed and more like moving away (this dictionary's explanation).",
  },
};

export function SquashAndStretch({ locale = "ko" }: { locale?: Locale }) {
  const tx = SQUASH_TEXT[locale];
  const reduced = useReducedMotion();
  const [kind, setKind] = useState("subtle");
  const [n, setN] = useState(0);
  const k = SQUASH.find((s) => s.value === kind)!;
  const [sx, sy] = reduced ? [1, 1] : [k.sx, k.sy];
  return (
    <div>
      <Controls>
        <Select label={tx.shape} value={kind} options={SQUASH.map(({ value }) => ({ value, label: tx.labels[value] }))} onChange={setKind} />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{tx.caption}</figcaption>
        <div className={`${stage} grid place-items-center py-8`}>
          <button
            type="button"
            data-squash={`${sx},${sy}`}
            onClick={() => setN((x) => x + 1)}
            style={{ "--sx": sx, "--sy": sy } as CSSProperties}
            className="h-12 origin-bottom rounded-xl bg-accent px-6 text-base font-bold text-accent-ink transition-transform duration-150 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-x-[var(--sx)] active:scale-y-[var(--sy)] active:duration-75"
          >
            {tx.pay}
          </button>
        </div>
        <Live className="mt-2">{n > 0 ? tx.pressed(n) : ""}</Live>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">{tx.reduced}</p>}
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 예비 동작: 지우면 살짝 물러났다 나가는 알림 ───────── */

const ANTICIPATION_TEXT = {
  ko: {
    label: "예비 동작",
    on: "있음 (왼쪽으로 10px 물러났다가)",
    off: "없음 (바로 나감)",
    caption: "'지우기'를 눌러 보세요",
    title: "배송 출발",
    body: " — 주문하신 상품이 출발했어요",
    dismiss: "지우기",
    undo: "알림 되돌리기",
    gone: "알림을 지웠어요",
    reduced: "움직임 줄이기 설정이라 물러나지 않고 흐려지기만 해요.",
    note: "물러나는 시간은 전체의 약 4분의 1(90ms). 반대 방향으로 한 번 움직여 '곧 오른쪽으로 나간다'를 미리 알려요 — 이 사전의 설명.",
  },
  en: {
    label: "Anticipation",
    on: "On (backs up 10px to the left first)",
    off: "Off (leaves right away)",
    caption: "Press 'Dismiss'",
    title: "Shipped",
    body: " — your order is on its way",
    dismiss: "Dismiss",
    undo: "Bring the notification back",
    gone: "Notification dismissed",
    reduced: "Reduce motion is on, so it only fades without backing up.",
    note: "Backing up takes about a quarter of the whole time (90ms). One move in the opposite direction signals 'about to leave to the right' ahead of time — this dictionary's explanation.",
  },
};

export function Anticipation({ locale = "ko" }: { locale?: Locale }) {
  const tx = ANTICIPATION_TEXT[locale];
  const reduced = useReducedMotion();
  const [mode, setMode] = useState("on");
  const [gone, setGone] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const undo = useRef<HTMLButtonElement>(null);
  const del = useRef<HTMLButtonElement>(null);
  // 지우면 '되돌리기'로, 되돌리면 '지우기'로 초점을 옮긴다(처음 그릴 때와 선택을 바꿀 때는 옮기지 않음)
  const focusNext = useRef(false);
  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    (gone ? undo : del).current?.focus();
  }, [gone]);
  const dismiss = () => {
    const el = card.current;
    if (!el) return;
    const frames: Keyframe[] = reduced
      ? [{ opacity: 1 }, { opacity: 0 }]
      : mode === "on"
        ? [{ transform: "none", easing: "ease-out" }, { offset: 0.25, transform: "translateX(-10px)", easing: "ease-in" }, { transform: "translateX(110%)", opacity: 0 }]
        : [{ transform: "none", easing: "ease-in" }, { transform: "translateX(110%)", opacity: 0 }];
    el.animate(frames, { duration: mode === "on" ? 360 : 280, fill: "forwards" }).finished.then(() => {
      focusNext.current = true;
      setGone(true);
    });
  };
  const restore = (focus = false) => {
    card.current?.getAnimations().forEach((a) => a.cancel());
    focusNext.current = focus;
    setGone(false);
  };
  return (
    <div>
      <Controls>
        <Select label={tx.label} value={mode} options={[{ value: "on", label: tx.on }, { value: "off", label: tx.off }]} onChange={(v) => {
            setMode(v);
            restore();
          }}
        />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{tx.caption}</figcaption>
        <div className={`${stage} overflow-hidden`}>
          <div ref={card} data-card hidden={gone} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-plate p-3">
            <p className="text-sm">
              <b>{tx.title}</b>{tx.body}
            </p>
            <button ref={del} type="button" className={secondaryBtn} onClick={dismiss}>
              {tx.dismiss}
            </button>
          </div>
          {gone && (
            <button ref={undo} type="button" className={secondaryBtn} onClick={() => restore(true)}>
              {tx.undo}
            </button>
          )}
        </div>
        <Live className="mt-2">{gone ? tx.gone : ""}</Live>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">{tx.reduced}</p>}
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 스테이징: 새 알림 하나만 움직이기 ───────── */

const STAGING_TEXT = {
  ko: {
    tiles: ["방문자 1,204", "주문 86", "매출 312만 원"],
    label: "스테이징",
    on: "있음 — 알림만 움직임",
    off: "없음 — 모두 함께 움직임",
    get: "새 알림 받기",
    moved: (n: number) => `움직인 요소 ${n}개`,
    hint: "‘새 알림 받기’를 눌러 보세요",
    alert: "새 알림: 재고가 5개 남았어요",
    note: "IxDF: 모든 요소가 주의를 다투면 헷갈릴 수 있다 — 볼 곳 하나만 움직이고 나머지는 최소로. 화면 낭독기에는 움직임 대신 글로 알려요(이 사전의 설명).",
  },
  en: {
    tiles: ["Visitors 1,204", "Orders 86", "Sales $3,120"],
    label: "Staging",
    on: "On — only the alert moves",
    off: "Off — everything moves together",
    get: "Get a new alert",
    moved: (n: number) => `${n} element${n === 1 ? "" : "s"} moved`,
    hint: "Press ‘Get a new alert’",
    alert: "New alert: 5 left in stock",
    note: "IxDF: when every element competes for attention it can get confusing — move only the one place to look and keep the rest minimal. Screen readers are told in words instead of motion (this dictionary's explanation).",
  },
};

export function Staging({ locale = "ko" }: { locale?: Locale }) {
  const tx = STAGING_TEXT[locale];
  const [mode, setMode] = useState("on");
  const [moved, setMoved] = useState(0);
  const [alert, setAlert] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const play = (m = mode) => {
    const root = box.current;
    if (!root) return;
    setAlert(true);
    const alertEl = root.querySelector<HTMLElement>("[data-alert]");
    const tiles = [...root.querySelectorAll<HTMLElement>("[data-tile]")];
    const targets = m === "on" ? (alertEl ? [alertEl] : []) : [...tiles, ...(alertEl ? [alertEl] : [])];
    setMoved(targets.length);
    targets.forEach((el) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ transform: "translateY(-16px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300, easing: "cubic-bezier(0.2, 0, 0, 1)" });
    });
    if (m === "on" && alertEl) alertEl.animate([{ boxShadow: "0 0 0 3px var(--accent)" }, { boxShadow: "0 0 0 0 transparent" }], { duration: 900, delay: 300 });
  };
  return (
    <div>
      <Controls>
        <Select
          label={tx.label}
          value={mode}
          options={[{ value: "on", label: tx.on }, { value: "off", label: tx.off }]}
          onChange={(v) => {
            setMode(v);
            play(v);
          }}
        />
        <button type="button" className={secondaryBtn} onClick={() => play()}>
          {tx.get}
        </button>
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption} data-moved={moved}>
          {moved ? tx.moved(moved) : tx.hint}
        </figcaption>
        <div ref={box} className={`${stage} grid gap-2`}>
          {/* 알림 자리는 늘 두어(숨김만 바꿈) 나머지 카드가 밀리지 않게 */}
          <p data-alert className={`rounded-lg bg-accent-soft p-2 text-sm font-semibold ${alert ? "" : "invisible"}`}>
            {tx.alert}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {tx.tiles.map((t) => (
              <p key={t} data-tile className="rounded-lg bg-plate p-2 text-center text-xs font-semibold">
                {t}
              </p>
            ))}
          </div>
        </div>
        <Live className="sr-only">{alert ? tx.alert : ""}</Live>
      </figure>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 팔로우 스루와 오버래핑 액션: 카드 안의 부분이 따로 따라옴 ───────── */

const OVERLAP = {
  block: { label: "한 덩어리 (모두 같이)", delays: [0, 0, 0], easing: "cubic-bezier(0.2, 0, 0, 1)" },
  overlap: { label: "오버래핑 + 팔로우 스루 (60·120ms 늦게, 살짝 넘침)", delays: [0, 60, 120], easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
};

const FOLLOW_TEXT = {
  ko: {
    modes: { block: OVERLAP.block.label, overlap: OVERLAP.overlap.label },
    how: "움직이는 방식",
    replay: "다시 재생",
    delay: "지연 ",
    name: "캔버스 토트백",
    price: "29,000원",
    note: "IxDF: 가장 중요한 요소(이미지)가 움직임을 이끌고 나머지가 따라와 위계를 세워요. 끝에서 살짝 넘쳤다 서게 한 것은 팔로우 스루를 보이는 이 사전의 체험이에요.",
  },
  en: {
    modes: {
      block: "One block (all together)",
      overlap: "Overlapping + follow-through (60·120ms later, slight overshoot)",
    },
    how: "How it moves",
    replay: "Replay",
    delay: "Delay ",
    name: "Canvas tote bag",
    price: "$29.00",
    note: "IxDF: the most important element (the image) leads the movement and the rest follow, building hierarchy. Letting it overshoot slightly at the end before settling is this dictionary's demo of follow-through.",
  },
};

export function FollowThrough({ locale = "ko" }: { locale?: Locale }) {
  const tx = FOLLOW_TEXT[locale];
  const [mode, setMode] = useState<keyof typeof OVERLAP>("overlap");
  const card = useRef<HTMLDivElement>(null);
  const play = (m = mode) => {
    const parts = [...(card.current?.querySelectorAll<HTMLElement>("[data-part]") ?? [])];
    parts.forEach((el, i) => {
      el.getAnimations().forEach((a) => a.cancel());
      el.animate([{ transform: "translateX(-60px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, delay: OVERLAP[m].delays[i], easing: OVERLAP[m].easing, fill: "backwards" });
    });
  };
  useAutoPlay(play);
  return (
    <div>
      <Controls>
        <Select
          label={tx.how}
          value={mode}
          options={(Object.keys(OVERLAP) as (keyof typeof OVERLAP)[]).map((value) => ({ value, label: tx.modes[value] }))}
          onChange={(v) => {
            setMode(v);
            play(v);
          }}
        />
        <button type="button" className={secondaryBtn} onClick={() => play()}>
          {tx.replay}
        </button>
      </Controls>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption} data-delays={OVERLAP[mode].delays.join(",")}>
          {tx.delay}{OVERLAP[mode].delays.join(" · ")}ms
        </figcaption>
        <div className={`${stage} overflow-hidden`}>
          <div ref={card} className="flex max-w-72 items-center gap-3 rounded-lg bg-plate p-3">
            <span data-part aria-hidden="true" className="size-16 shrink-0 rounded-lg bg-accent" />
            <span className="min-w-0">
              <span data-part className="block text-sm font-bold">
                {tx.name}
              </span>
              <span data-part className="block text-sm text-ink-muted">
                {tx.price}
              </span>
            </span>
          </div>
        </div>
      </figure>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 보조 동작: 체크(주 동작) + 둘레로 퍼지는 점(보조 동작) ───────── */

const SECONDARY = [
  { value: "off", label: "없음 — 체크만" },
  { value: "on", label: "있음 — 작은 점 6개" },
  { value: "heavy", label: "과함 — 큰 점 16개가 넓게" },
];

const SECONDARY_TEXT = {
  ko: {
    modes: Object.fromEntries(SECONDARY.map((s) => [s.value, s.label])) as Record<string, string>,
    label: "보조 동작",
    reset: "처음으로",
    caption: "폼을 다 썼다고 치고 '가입하기'를 눌러 보세요",
    done: "✓ 가입했어요",
    signUp: "가입하기",
    live: "가입했어요",
    reduced: "움직임 줄이기 설정이라 보조 동작(점)은 빼고 체크만 보여요.",
    note: "스매싱 매거진: 보조 동작은 주 동작을 강조해야지 주의를 빼앗으면 안 돼요. '과함'은 체크보다 점이 더 눈에 띄어요.",
  },
  en: {
    modes: { off: "Off — check only", on: "On — 6 small dots", heavy: "Too much — 16 big dots, spread wide" } as Record<string, string>,
    label: "Secondary action",
    reset: "Reset",
    caption: "Pretend the form is filled in and press 'Sign up'",
    done: "✓ Signed up",
    signUp: "Sign up",
    live: "Signed up",
    reduced: "Reduce motion is on, so the secondary action (dots) is left out and only the check shows.",
    note: "Smashing Magazine: a secondary action should emphasize the main action, not steal attention from it. With 'Too much', the dots stand out more than the check.",
  },
};

export function SecondaryAction({ locale = "ko" }: { locale?: Locale }) {
  const tx = SECONDARY_TEXT[locale];
  const reduced = useReducedMotion();
  const [mode, setMode] = useState("on");
  const [done, setDone] = useState(false);
  const dots = useRef<HTMLSpanElement>(null);
  const count = mode === "off" || reduced ? 0 : mode === "on" ? 6 : 16;
  const submit = () => {
    if (done) return;
    setDone(true);
    const wrap = dots.current;
    if (!wrap || !count) return;
    const far = mode === "heavy" ? 120 : 36;
    [...wrap.children].forEach((d, i) => {
      const a = (i / count) * Math.PI * 2;
      (d as HTMLElement).animate(
        [{ transform: "translate(0, 0) scale(1)", opacity: 1 }, { transform: `translate(${Math.cos(a) * far}px, ${Math.sin(a) * far}px) scale(0.4)`, opacity: 0 }],
        { duration: mode === "heavy" ? 1200 : 400, easing: "cubic-bezier(0.2, 0, 0, 1)", fill: "forwards" },
      );
    });
  };
  return (
    <div>
      <Controls>
        <Select label={tx.label} value={mode} options={SECONDARY.map(({ value }) => ({ value, label: tx.modes[value] }))} onChange={(v) => {
            setMode(v);
            setDone(false);
          }}
        />
        <button type="button" className={secondaryBtn} onClick={() => setDone(false)}>
          {tx.reset}
        </button>
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{tx.caption}</figcaption>
        <div className={`${stage} grid place-items-center overflow-hidden py-10`}>
          <span className="relative">
            <span ref={dots} data-dots={count} aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
              {Array.from({ length: count }, (_, i) => (
                <span key={`${mode}${i}`} className={`col-start-1 row-start-1 rounded-full bg-accent opacity-0 ${mode === "heavy" ? "size-4" : "size-2"}`} />
              ))}
            </span>
            <button type="button" onClick={submit} aria-disabled={done} className="relative h-12 min-w-36 rounded-xl bg-accent px-6 text-base font-bold text-accent-ink">
              {done ? tx.done : tx.signUp}
            </button>
          </span>
        </div>
        <Live className="mt-2">{done ? tx.live : ""}</Live>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">{tx.reduced}</p>}
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 과장: 좋아요 하트가 얼마나 커지나 ───────── */

const EXAG = [
  { value: 1, label: "없음 (1배)" },
  { value: 1.15, label: "적당 (1.15배)" },
  { value: 1.6, label: "과함 (1.6배 + 출렁임)" },
];

const EXAG_TEXT = {
  ko: {
    labels: EXAG.map((e) => e.label),
    label: "과장 정도",
    caption: "하트를 눌러 보세요",
    like: "좋아요",
    reduced: "움직임 줄이기 설정이라 크기는 바꾸지 않고 색과 숫자만 바뀌어요.",
    note: "모닝스타(타이밍 절): 과장은 의도를 살리는 만큼만 아껴서. 자주 누르는 버튼일수록 작게 — 이 사전의 설명.",
  },
  en: {
    labels: ["None (1×)", "Moderate (1.15×)", "Too much (1.6× + wobble)"],
    label: "Amount of exaggeration",
    caption: "Press the heart",
    like: "Like",
    reduced: "Reduce motion is on, so the size doesn't change — only the color and the number do.",
    note: "Morningstar (timing section): use exaggeration sparingly, only as much as serves the intent. The more often a button is pressed, the smaller it should be — this dictionary's explanation.",
  },
};

export function Exaggeration({ locale = "ko" }: { locale?: Locale }) {
  const tx = EXAG_TEXT[locale];
  const reduced = useReducedMotion();
  const [scale, setScale] = useState(1.15);
  const [liked, setLiked] = useState(false);
  const heart = useRef<HTMLSpanElement>(null);
  const toggle = () => {
    const next = !liked;
    setLiked(next);
    if (!next || reduced || scale === 1) return;
    const frames = scale > 1.5 ? [1, scale, 0.8, 1.25, 0.95, 1] : [1, scale, 1];
    heart.current?.animate(
      frames.map((s) => ({ transform: `scale(${s})` })),
      { duration: scale > 1.5 ? 700 : 200, easing: "ease-out" },
    );
  };
  return (
    <div>
      <Controls>
        <Select label={tx.label} value={scale} options={EXAG.map(({ value }, i) => ({ value, label: tx.labels[i] }))} onChange={(v) => {
            setScale(v);
            setLiked(false);
          }}
        />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>{tx.caption}</figcaption>
        <div className={`${stage} grid place-items-center py-8`}>
          <button type="button" aria-pressed={liked} onClick={toggle} data-scale={scale} className="flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold">
            <span ref={heart} aria-hidden="true" className={`text-2xl ${liked ? "text-[#d73a49] dark:text-[#ff8a96]" : "text-ink-muted"}`}>
              {liked ? "♥" : "♡"}
            </span>
            {tx.like} {liked ? 13 : 12}
          </button>
        </div>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">{tx.reduced}</p>}
      <p className={note}>{tx.note}</p>
    </div>
  );
}
