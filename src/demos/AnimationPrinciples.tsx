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

export function AnimationPrinciples() {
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
        <legend className="text-sm font-bold text-ink-muted">켤 원칙</legend>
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
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-3">
        <button type="button" className={secondaryBtn} onClick={() => play()}>
          다시 재생
        </button>
      </div>
      <ReducedNote />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption} data-count={count}>
          켠 원칙 {count}개 · 1400ms
        </figcaption>
        <div className={stage}>
          <div className="relative mx-auto h-[110px] w-[240px]">
            <span aria-hidden="true" className="absolute right-0 bottom-0 left-0 h-px bg-line" />
            <span ref={ball} data-ball aria-hidden="true" className="absolute bottom-0 left-2 size-6 origin-bottom rounded-full bg-accent" />
          </div>
        </div>
      </figure>
      <p className={note}>원칙을 모두 끄면 공이 직선·같은 빠르기로 미끄러져 기계처럼 보여요. 이 사전의 체험 — 12원칙 중 움직임 한 번으로 보일 수 있는 네 가지만 골랐어요.</p>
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

export function SquashAndStretch() {
  const reduced = useReducedMotion();
  const [kind, setKind] = useState("subtle");
  const [n, setN] = useState(0);
  const k = SQUASH.find((s) => s.value === kind)!;
  const [sx, sy] = reduced ? [1, 1] : [k.sx, k.sy];
  return (
    <div>
      <Controls>
        <Select label="누를 때 모양" value={kind} options={SQUASH.map(({ value, label }) => ({ value, label }))} onChange={setKind} />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>버튼을 꾹 눌러 보세요 (Space를 누르고 있어도 돼요)</figcaption>
        <div className={`${stage} grid place-items-center py-8`}>
          <button
            type="button"
            data-squash={`${sx},${sy}`}
            onClick={() => setN((x) => x + 1)}
            style={{ "--sx": sx, "--sy": sy } as CSSProperties}
            className="h-12 origin-bottom rounded-xl bg-accent px-6 text-base font-bold text-accent-ink transition-transform duration-150 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-x-[var(--sx)] active:scale-y-[var(--sy)] active:duration-75"
          >
            결제하기
          </button>
        </div>
        <Live className="mt-2">{n > 0 ? `눌렀어요 ${n}번` : ""}</Live>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">움직임 줄이기 설정이라 모양은 바꾸지 않아요.</p>}
      <p className={note}>IxDF: 늘이면 가늘어지고 눌리면 넓어지게 — 부피를 지키는 것이 핵심. &apos;부피 안 지킴&apos;은 눌린다기보다 멀어지는 것처럼 보여요(이 사전의 설명).</p>
    </div>
  );
}

/* ───────── 예비 동작: 지우면 살짝 물러났다 나가는 알림 ───────── */

export function Anticipation() {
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
        <Select label="예비 동작" value={mode} options={[{ value: "on", label: "있음 (왼쪽으로 10px 물러났다가)" }, { value: "off", label: "없음 (바로 나감)" }]} onChange={(v) => {
            setMode(v);
            restore();
          }}
        />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>&apos;지우기&apos;를 눌러 보세요</figcaption>
        <div className={`${stage} overflow-hidden`}>
          <div ref={card} data-card hidden={gone} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-plate p-3">
            <p className="text-sm">
              <b>배송 출발</b> — 주문하신 상품이 출발했어요
            </p>
            <button ref={del} type="button" className={secondaryBtn} onClick={dismiss}>
              지우기
            </button>
          </div>
          {gone && (
            <button ref={undo} type="button" className={secondaryBtn} onClick={() => restore(true)}>
              알림 되돌리기
            </button>
          )}
        </div>
        <Live className="mt-2">{gone ? "알림을 지웠어요" : ""}</Live>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">움직임 줄이기 설정이라 물러나지 않고 흐려지기만 해요.</p>}
      <p className={note}>물러나는 시간은 전체의 약 4분의 1(90ms). 반대 방향으로 한 번 움직여 &apos;곧 오른쪽으로 나간다&apos;를 미리 알려요 — 이 사전의 설명.</p>
    </div>
  );
}

/* ───────── 스테이징: 새 알림 하나만 움직이기 ───────── */

const TILES = ["방문자 1,204", "주문 86", "매출 312만 원"];

export function Staging() {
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
          label="스테이징"
          value={mode}
          options={[{ value: "on", label: "있음 — 알림만 움직임" }, { value: "off", label: "없음 — 모두 함께 움직임" }]}
          onChange={(v) => {
            setMode(v);
            play(v);
          }}
        />
        <button type="button" className={secondaryBtn} onClick={() => play()}>
          새 알림 받기
        </button>
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption} data-moved={moved}>
          {moved ? `움직인 요소 ${moved}개` : "‘새 알림 받기’를 눌러 보세요"}
        </figcaption>
        <div ref={box} className={`${stage} grid gap-2`}>
          {/* 알림 자리는 늘 두어(숨김만 바꿈) 나머지 카드가 밀리지 않게 */}
          <p data-alert className={`rounded-lg bg-accent-soft p-2 text-sm font-semibold ${alert ? "" : "invisible"}`}>
            새 알림: 재고가 5개 남았어요
          </p>
          <div className="grid grid-cols-3 gap-2">
            {TILES.map((t) => (
              <p key={t} data-tile className="rounded-lg bg-plate p-2 text-center text-xs font-semibold">
                {t}
              </p>
            ))}
          </div>
        </div>
        <Live className="sr-only">{alert ? "새 알림: 재고가 5개 남았어요" : ""}</Live>
      </figure>
      <p className={note}>IxDF: 모든 요소가 주의를 다투면 헷갈릴 수 있다 — 볼 곳 하나만 움직이고 나머지는 최소로. 화면 낭독기에는 움직임 대신 글로 알려요(이 사전의 설명).</p>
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

export function SecondaryAction() {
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
        <Select label="보조 동작" value={mode} options={SECONDARY} onChange={(v) => {
            setMode(v);
            setDone(false);
          }}
        />
        <button type="button" className={secondaryBtn} onClick={() => setDone(false)}>
          처음으로
        </button>
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>폼을 다 썼다고 치고 &apos;가입하기&apos;를 눌러 보세요</figcaption>
        <div className={`${stage} grid place-items-center overflow-hidden py-10`}>
          <span className="relative">
            <span ref={dots} data-dots={count} aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
              {Array.from({ length: count }, (_, i) => (
                <span key={`${mode}${i}`} className={`col-start-1 row-start-1 rounded-full bg-accent opacity-0 ${mode === "heavy" ? "size-4" : "size-2"}`} />
              ))}
            </span>
            <button type="button" onClick={submit} aria-disabled={done} className="relative h-12 min-w-36 rounded-xl bg-accent px-6 text-base font-bold text-accent-ink">
              {done ? "✓ 가입했어요" : "가입하기"}
            </button>
          </span>
        </div>
        <Live className="mt-2">{done ? "가입했어요" : ""}</Live>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">움직임 줄이기 설정이라 보조 동작(점)은 빼고 체크만 보여요.</p>}
      <p className={note}>스매싱 매거진: 보조 동작은 주 동작을 강조해야지 주의를 빼앗으면 안 돼요. &apos;과함&apos;은 체크보다 점이 더 눈에 띄어요.</p>
    </div>
  );
}

/* ───────── 과장: 좋아요 하트가 얼마나 커지나 ───────── */

const EXAG = [
  { value: 1, label: "없음 (1배)" },
  { value: 1.15, label: "적당 (1.15배)" },
  { value: 1.6, label: "과함 (1.6배 + 출렁임)" },
];

export function Exaggeration() {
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
        <Select label="과장 정도" value={scale} options={EXAG} onChange={(v) => {
            setScale(v);
            setLiked(false);
          }}
        />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className={caption}>하트를 눌러 보세요</figcaption>
        <div className={`${stage} grid place-items-center py-8`}>
          <button type="button" aria-pressed={liked} onClick={toggle} data-scale={scale} className="flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold">
            <span ref={heart} aria-hidden="true" className={`text-2xl ${liked ? "text-[#d73a49] dark:text-[#ff8a96]" : "text-ink-muted"}`}>
              {liked ? "♥" : "♡"}
            </span>
            좋아요 {liked ? 13 : 12}
          </button>
        </div>
      </figure>
      {reduced && <p className="mt-2 text-sm text-ink-muted">움직임 줄이기 설정이라 크기는 바꾸지 않고 색과 숫자만 바뀌어요.</p>}
      <p className={note}>모닝스타(타이밍 절): 과장은 의도를 살리는 만큼만 아껴서. 자주 누르는 버튼일수록 작게 — 이 사전의 설명.</p>
    </div>
  );
}
