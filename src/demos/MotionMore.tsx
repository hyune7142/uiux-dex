"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Locale } from "@/lib/i18n";
import { secondaryBtn } from "./ui";

// T-09 묶음 2: 공용 놀이터(Enter.tsx) 모양에 맞지 않는 모션 항목들(그릇 펼침·뷰 전환·모핑·길·계속 움직임·반응·줄이기).
// 규칙은 Enter와 같다 — 고르면 바로 재생, 움직임 줄이기 설정이면 저절로 재생하지 않음, 계속 움직이면 멈춤 버튼.

const selectCls = "mt-1 h-10 max-w-full rounded-xl border border-line bg-surface px-3 text-sm font-semibold";

export function Select<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  const id = useId();
  return (
    <div className="max-w-full">
      <label htmlFor={id} className="block text-sm font-bold text-ink-muted">
        {label}
      </label>
      <select
        id={id}
        value={String(value)}
        onChange={(e) => {
          const raw = e.target.value;
          onChange((typeof value === "number" ? Number(raw) : raw) as T);
        }}
        className={selectCls}
      >
        {options.map((o) => (
          <option key={o.value} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export const Controls = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-wrap items-end gap-x-4 gap-y-3">{children}</div>
);

export function ReducedNote({ loop, locale = "ko" }: { loop?: boolean; locale?: Locale }) {
  const reduced = useReducedMotion();
  if (!reduced) return null;
  return (
    <p className="mt-3 text-sm text-ink-muted">
      {locale === "en" ? (
        <>Reduce motion is on, so it doesn&apos;t {loop ? "move" : "play"} on its own. It plays only when you choose an option or press a button.</>
      ) : (
        <>
          움직임 줄이기 설정이 켜져 있어 저절로 {loop ? "움직이지" : "재생하지"} 않아요. 선택하거나 버튼을 누를 때만 보여 드려요.
        </>
      )}
    </p>
  );
}

const SPEED = [
  { value: 300, label: "빠르게 300ms" },
  { value: 600, label: "보통 600ms" },
  { value: 1200, label: "느리게 1200ms" },
];
const SPEED_EN = [
  { value: 300, label: "Fast 300ms" },
  { value: 600, label: "Normal 600ms" },
  { value: 1200, label: "Slow 1200ms" },
];

const noop = () => () => {};

/** 뷰 전환: document.startViewTransition이 있으면 브라우저가 전·후를 이어 주고, 없으면 즉시 바꾼다(그렇다고 밝힌다). */
const VT_TEXT = {
  ko: {
    items: ["산", "바다", "숲"],
    target: "옮겨 갈 요소",
    named: "항목마다 이름 붙이기 (옮겨 감)",
    plain: "항목 이름 없음 (무대째 크로스페이드)",
    duration: "전환 시간",
    view: "보기 방식",
    list: "목록",
    grid: "격자",
    yes: "이 브라우저는 document.startViewTransition을 지원해요 — 브라우저가 바뀌기 전·후를 찍어 이어 줍니다.",
    no: "이 브라우저에는 document.startViewTransition이 없어요 — 대안으로 애니메이션 없이 즉시 바뀝니다.",
    listView: "목록 보기",
    gridView: "격자 보기",
    namedCap: "이름 붙임",
    plainCap: "이름 없음",
  },
  en: {
    items: ["Mountain", "Sea", "Forest"],
    target: "What moves",
    named: "Name each item (they move)",
    plain: "No item names (whole stage crossfades)",
    duration: "Transition duration",
    view: "View",
    list: "List",
    grid: "Grid",
    yes: "This browser supports document.startViewTransition — the browser captures the before and after and connects them.",
    no: "This browser has no document.startViewTransition — as a fallback it changes instantly, without animation.",
    listView: "List view",
    gridView: "Grid view",
    namedCap: "Named",
    plainCap: "Unnamed",
  },
};

export function ViewTransition({ locale = "ko" }: { locale?: Locale }) {
  const x = VT_TEXT[locale];
  const [layout, setLayout] = useState<"list" | "grid">("list");
  const [named, setNamed] = useState("named");
  const [ms, setMs] = useState(1200);
  // 지원 여부는 브라우저에서만 안다(서버 렌더 중에는 null — 아무 말도 하지 않음)
  const supported = useSyncExternalStore(
    noop,
    () => typeof document.startViewTransition === "function",
    () => null,
  );
  const prefix = `vt${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const ITEMS = x.items;
  // 무대에는 늘 이름을 줘서 '이름 없음'이어도 무대 안에서만 크로스페이드되게 한다
  const names = [`${prefix}-stage`, ...ITEMS.map((_, i) => `${prefix}-${i}`)];

  const change = (next: "list" | "grid") => {
    if (next === layout) return;
    if (typeof document.startViewTransition !== "function") return setLayout(next);
    document.startViewTransition(() => flushSync(() => setLayout(next)));
  };

  return (
    <div>
      {/* 전환 시간은 이 체험에 붙인 이름(무대·항목)에만 — 페이지의 다른 전환(root 등)은 그대로 */}
      <style>{names.map((n) => `::view-transition-group(${n}),::view-transition-old(${n}),::view-transition-new(${n})`).join(",") + `{animation-duration:${ms}ms}`}</style>
      <Controls>
        <Select
          label={x.target}
          value={named}
          options={[
            { value: "named", label: x.named },
            { value: "plain", label: x.plain },
          ]}
          onChange={setNamed}
        />
        <Select label={x.duration} value={ms} options={[{ value: 300, label: "300ms" }, { value: 1200, label: "1200ms" }]} onChange={setMs} />
        <div role="group" aria-label={x.view} className="flex gap-2">
          {(["list", "grid"] as const).map((l) => (
            <button key={l} type="button" aria-pressed={layout === l} onClick={() => change(l)} className={`${secondaryBtn} aria-pressed:border-accent aria-pressed:bg-accent-soft`}>
              {l === "list" ? x.list : x.grid}
            </button>
          ))}
        </div>
      </Controls>
      <p data-support className="mt-3 text-sm text-ink-muted" aria-live="polite">
        {supported === null
          ? ""
          : supported
            ? x.yes
            : x.no}
      </p>
      <figure data-stage className="mt-2 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">
          {layout === "list" ? x.listView : x.gridView} · {named === "named" ? x.namedCap : x.plainCap}
        </figcaption>
        <ul data-layout={layout} style={{ viewTransitionName: names[0] }} className={`mt-2 rounded-xl bg-surface p-3 ${layout === "grid" ? "grid grid-cols-3 gap-2" : "space-y-2"}`}>
          {ITEMS.map((t, i) => (
            <li
              key={t}
              style={named === "named" ? { viewTransitionName: names[i + 1] } : undefined}
              className={`rounded-lg bg-plate font-semibold ${layout === "grid" ? "grid h-20 place-items-center" : "px-3 py-2"}`}
            >
              {t}
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
}

const MORPH_TEXT = {
  ko: {
    mode: "바꾸는 방식",
    morph: "모핑 (이어져 바뀜)",
    swap: "즉시 교체 (비교)",
    speed: "속도",
    speeds: SPEED,
    caption: (ms: number) => `모핑 · ${ms}ms`,
    swapCaption: "즉시 교체",
    menu: "메뉴",
    following: "팔로잉",
    follow: "팔로우",
    open: "메뉴 열림 (X)",
    closed: "메뉴 닫힘 (세 줄)",
  },
  en: {
    mode: "How it changes",
    morph: "Morph (changes continuously)",
    swap: "Instant swap (comparison)",
    speed: "Speed",
    speeds: SPEED_EN,
    caption: (ms: number) => `Morph · ${ms}ms`,
    swapCaption: "Instant swap",
    menu: "Menu",
    following: "Following",
    follow: "Follow",
    open: "Menu open (X)",
    closed: "Menu closed (three lines)",
  },
};

/** 모핑: 세 줄이 X로 이어져 바뀐다(닐슨 노먼 그룹 예: 위·아래 줄은 돌고 가운데 줄은 사라짐). 비교로 즉시 교체. */
export function Morph({ locale = "ko" }: { locale?: Locale }) {
  const x = MORPH_TEXT[locale];
  const [mode, setMode] = useState("morph");
  const [ms, setMs] = useState(300);
  const [open, setOpen] = useState(false);
  const [following, setFollowing] = useState(false);
  const t = mode === "morph" ? `transform ${ms}ms ease-in-out, opacity ${ms}ms ease-in-out, background-color ${ms}ms, color ${ms}ms` : "none";
  const bar = "absolute left-0 h-1 w-full rounded-full bg-ink";
  return (
    <div>
      <Controls>
        <Select
          label={x.mode}
          value={mode}
          options={[
            { value: "morph", label: x.morph },
            { value: "swap", label: x.swap },
          ]}
          onChange={setMode}
        />
        <Select label={x.speed} value={ms} options={[{ value: 100, label: "100ms" }, ...x.speeds]} onChange={setMs} />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">
          {mode === "morph" ? x.caption(ms) : x.swapCaption}
        </figcaption>
        <div className="mt-2 flex flex-wrap items-center gap-6 rounded-xl bg-surface p-4">
          <button
            type="button"
            aria-label={x.menu}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="grid size-12 place-items-center rounded-xl border border-line"
          >
            <span aria-hidden="true" className="relative block h-5 w-6">
              <span data-bar style={{ transition: t, transform: open ? "translateY(8px) rotate(45deg)" : "none" }} className={`${bar} top-0`} />
              <span data-bar style={{ transition: t, opacity: open ? 0 : 1 }} className={`${bar} top-2`} />
              <span data-bar style={{ transition: t, transform: open ? "translateY(-8px) rotate(-45deg)" : "none" }} className={`${bar} top-4`} />
            </span>
          </button>
          {/* ui-patterns.com 모핑 컨트롤: 같은 버튼이 모드에 따라 글·색을 바꾼다(글꼴·크기는 그대로) */}
          <button
            type="button"
            aria-pressed={following}
            onClick={() => setFollowing(!following)}
            style={{ transition: t }}
            className={`h-10 rounded-full px-5 text-sm font-semibold ${following ? "bg-ink text-surface" : "border border-line bg-surface text-ink"}`}
          >
            {following ? x.following : x.follow}
          </button>
          <span className="text-sm text-ink-muted">{open ? x.open : x.closed}</span>
        </div>
      </figure>
    </div>
  );
}

// 모션 경로: 240×120 상자 안의 길(같은 시작·끝 점)
const PATHS = {
  arc: { d: "M 14 106 Q 120 -40 226 106", label: "호 (위로 볼록)" },
  line: { d: "M 14 106 L 226 14", label: "직선 (대각선)" },
  s: { d: "M 14 106 C 110 106 130 14 226 14", label: "S자 곡선" },
} as const;

const PATH_TEXT = {
  ko: {
    labels: { arc: PATHS.arc.label, line: PATHS.line.label, s: PATHS.s.label },
    path: "경로",
    easing: "이징",
    replay: "다시 재생",
    note: "점선 = 길(offset-path) · 빠르기는 이징이 정한다",
  },
  en: {
    labels: { arc: "Arc (curving upward)", line: "Straight line (diagonal)", s: "S-curve" },
    path: "Path",
    easing: "Easing",
    replay: "Replay",
    note: "Dashed line = path (offset-path) · easing sets the speed",
  },
};

/** 모션 경로: offset-path로 길을 정하고 offset-distance를 0%→100%로 움직인다. 이징은 길과 따로. */
export function MotionPath({ locale = "ko" }: { locale?: Locale }) {
  const t = PATH_TEXT[locale];
  const [path, setPath] = useState<keyof typeof PATHS>("arc");
  const [easing, setEasing] = useState("ease-in-out");
  const ball = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const play = (d: string = PATHS[path].d, e = easing) => {
    const el = ball.current;
    if (!el) return;
    el.style.offsetPath = `path("${d}")`;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate([{ offsetDistance: "0%" }, { offsetDistance: "100%" }], { duration: 1600, easing: e, fill: "both" });
  };
  useEffect(() => {
    if (!reduced) play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
  return (
    <div>
      <Controls>
        <Select
          label={t.path}
          value={path}
          options={Object.keys(PATHS).map((k) => ({ value: k as keyof typeof PATHS, label: t.labels[k as keyof typeof PATHS] }))}
          onChange={(k) => {
            setPath(k);
            play(PATHS[k].d);
          }}
        />
        <Select
          label={t.easing}
          value={easing}
          options={[
            { value: "ease-in-out", label: "ease-in-out" },
            { value: "linear", label: "linear" },
            { value: "ease-out", label: "ease-out" },
          ]}
          onChange={(e) => {
            setEasing(e);
            play(undefined, e);
          }}
        />
        <button type="button" onClick={() => play()} className={secondaryBtn}>
          {t.replay}
        </button>
      </Controls>
      <ReducedNote locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">
          {t.labels[path]} · {easing} · 1600ms
        </figcaption>
        <div className="mt-2 rounded-xl bg-surface p-3">
          <div className="relative mx-auto h-[120px] w-[240px]">
            <svg aria-hidden="true" viewBox="0 0 240 120" className="absolute inset-0 h-full w-full overflow-visible text-ink-muted">
              <path d={PATHS[path].d} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
            </svg>
            <span
              ref={ball}
              data-ball
              aria-hidden="true"
              style={{ offsetPath: `path("${PATHS[path].d}")`, offsetRotate: "0deg", offsetAnchor: "center" }}
              className="absolute top-0 left-0 size-5 rounded-full bg-accent"
            />
          </div>
          <p className="mt-2 text-center text-xs text-ink-muted">{t.note}</p>
        </div>
      </figure>
    </div>
  );
}

/** 계속 움직이는 효과의 공용 틀: 저절로 시작(움직임 줄이기면 안 함), 멈춤·계속 버튼(WCAG 2.2.2). */
function useLoop(start: () => Animation[] | undefined, deps: unknown[], locale: Locale = "ko") {
  const reduced = useReducedMotion();
  const anims = useRef<Animation[]>([]);
  const [paused, setPaused] = useState(true);
  // 사용자가 고르거나 누른 뒤에는 움직임 줄이기 설정이어도 보여 준다(Enter 놀이터와 같은 규칙)
  const touched = useRef(false);
  const run = () => {
    anims.current.forEach((a) => a.cancel());
    anims.current = start() ?? [];
    setPaused(false);
  };
  useEffect(() => {
    if (!reduced || touched.current) run();
    return () => anims.current.forEach((a) => a.cancel());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
  const toggle = () => {
    touched.current = true;
    if (!anims.current.length || anims.current.every((a) => a.playState === "idle")) return run();
    anims.current.forEach((a) => (paused ? a.play() : a.pause()));
    setPaused(!paused);
  };
  const button = (
    <button type="button" onClick={toggle} className={secondaryBtn}>
      {paused ? (locale === "en" ? "Play" : "움직이기") : locale === "en" ? "Pause" : "멈춤"}
    </button>
  );
  const touch = () => void (touched.current = true);
  return { button, touch };
}

/** 펄스: 투명도가 오르내림(애플 Pulse·테일윈드 animate-pulse) / 비교: 퍼지며 사라짐(테일윈드 ping·폴라리스 pulse 토큰 값) */
const PULSE_TEXT = {
  ko: {
    shape: "모양",
    opacity: "투명도 오르내림 (펄스)",
    ping: "퍼지며 사라짐 (비교: ping)",
    once: "한 번 시간",
    secs: [{ value: 1000, label: "1초" }, { value: 2000, label: "2초" }],
    opacityCap: "투명도 1 → 0.5 → 1",
    pingCap: "크기 1 → 2, 투명도 → 0",
    badge: "새 알림",
    srOpacity: "내용을 불러오는 중인 회색 틀",
    srPing: "새 알림 표시",
  },
  en: {
    shape: "Shape",
    opacity: "Opacity rises and falls (pulse)",
    ping: "Grows and disappears (comparison: ping)",
    once: "Duration of one cycle",
    secs: [{ value: 1000, label: "1s" }, { value: 2000, label: "2s" }],
    opacityCap: "Opacity 1 → 0.5 → 1",
    pingCap: "Scale 1 → 2, opacity → 0",
    badge: "New notification",
    srOpacity: "Gray placeholder while content loads",
    srPing: "New notification indicator",
  },
};

export function Pulse({ locale = "ko" }: { locale?: Locale }) {
  const x = PULSE_TEXT[locale];
  const [shape, setShape] = useState("opacity");
  const [ms, setMs] = useState(2000);
  const box = useRef<HTMLDivElement>(null);
  const { button, touch } = useLoop(() => {
    const el = box.current?.querySelector<HTMLElement>("[data-pulse]");
    if (!el) return;
    return [
      shape === "opacity"
        ? el.animate([{ opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], { duration: ms, easing: "cubic-bezier(0.4, 0, 0.6, 1)", iterations: Infinity })
        : el.animate(
            [
              { transform: "scale(1)", opacity: 0.75 },
              { offset: 0.75, transform: "scale(2)", opacity: 0 },
              { transform: "scale(2)", opacity: 0 },
            ],
            { duration: ms, easing: "cubic-bezier(0, 0, 0.2, 1)", iterations: Infinity },
          ),
    ];
  }, [shape, ms], locale);
  return (
    <div>
      <Controls>
        <Select
          label={x.shape}
          value={shape}
          options={[
            { value: "opacity", label: x.opacity },
            { value: "ping", label: x.ping },
          ]}
          onChange={(v) => {
            touch();
            setShape(v);
          }}
        />
        <Select label={x.once} value={ms} options={x.secs} onChange={(v) => {
            touch();
            setMs(v);
          }} />
        {button}
      </Controls>
      <ReducedNote loop locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">
          {locale === "en" ? (
            <>
              {shape === "opacity" ? x.opacityCap : x.pingCap} · every {ms / 1000}s
            </>
          ) : (
            <>
              {shape === "opacity" ? x.opacityCap : x.pingCap} · {ms / 1000}초마다
            </>
          )}
        </figcaption>
        <div ref={box} className="mt-2 rounded-xl bg-surface p-4">
          {shape === "opacity" ? (
            <div data-pulse aria-hidden="true" className="flex gap-3">
              <div className="size-12 rounded-lg bg-plate" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-3 w-3/4 rounded bg-plate" />
                <div className="h-3 w-1/2 rounded bg-plate" />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="relative flex size-3">
                <span data-pulse className="absolute inline-flex size-full rounded-full bg-accent" />
                <span className="relative inline-flex size-3 rounded-full bg-accent" />
              </span>
              <span className="text-sm font-semibold">{x.badge}</span>
            </div>
          )}
          <p className="sr-only">{shape === "opacity" ? x.srOpacity : x.srPing}</p>
        </div>
      </figure>
    </div>
  );
}

/** 스핀: 같은 빠르기(linear)로 계속 돈다. 비교로 ease-in-out을 고르면 바퀴마다 멈칫한다. */
const SPIN_TEXT = {
  ko: {
    once: "한 바퀴 시간",
    secs: [{ value: 600, label: "0.6초" }, { value: 1000, label: "1초" }, { value: 2000, label: "2초" }],
    curve: "곡선",
    linear: "linear (같은 빠르기)",
    easeInOut: "ease-in-out (비교: 바퀴마다 멈칫)",
    cap: (s: number) => `한 바퀴 ${s}초`,
    saving: "저장 중…",
  },
  en: {
    once: "Time per turn",
    secs: [{ value: 600, label: "0.6s" }, { value: 1000, label: "1s" }, { value: 2000, label: "2s" }],
    curve: "Curve",
    linear: "linear (constant speed)",
    easeInOut: "ease-in-out (comparison: hitches every turn)",
    cap: (s: number) => `One turn ${s}s`,
    saving: "Saving…",
  },
};

export function Spin({ locale = "ko" }: { locale?: Locale }) {
  const t = SPIN_TEXT[locale];
  const [ms, setMs] = useState(1000);
  const [easing, setEasing] = useState("linear");
  const icon = useRef<SVGSVGElement>(null);
  const { button, touch } = useLoop(() => {
    const el = icon.current;
    if (!el) return;
    return [el.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: ms, easing, iterations: Infinity })];
  }, [ms, easing], locale);
  return (
    <div>
      <Controls>
        <Select label={t.once} value={ms} options={t.secs} onChange={(v) => {
            touch();
            setMs(v);
          }} />
        <Select
          label={t.curve}
          value={easing}
          options={[
            { value: "linear", label: t.linear },
            { value: "ease-in-out", label: t.easeInOut },
          ]}
          onChange={(v) => {
            touch();
            setEasing(v);
          }}
        />
        {button}
      </Controls>
      <ReducedNote loop locale={locale} />
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">
          {t.cap(ms / 1000)} · {easing}
        </figcaption>
        <div className="mt-2 rounded-xl bg-surface p-4">
          <span className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-semibold text-accent-ink">
            <svg ref={icon} aria-hidden="true" viewBox="0 0 24 24" className="size-5">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
              <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
            {t.saving}
          </span>
        </div>
      </figure>
    </div>
  );
}

const MICRO_TEXT = {
  ko: {
    label: "반응 시간",
    options: ["70ms (카본 fast-01)", "100ms (닐슨 노먼 그룹)", "400ms (느림)", "1000ms (비교: 너무 느림)"],
    caption: (ms: number) => `반응 ${ms}ms · ease-out`,
    like: "좋아요",
    likeLog: (liked: boolean, ms: number) => `트리거: 좋아요 누름 → 피드백: 하트가 ${liked ? "비며" : "차며"} 살짝 커졌다 돌아옴 (${ms}ms)`,
    notify: "알림 받기",
    switchLog: (on: boolean, ms: number) => `트리거: 스위치 누름 → 피드백: 손잡이가 ${on ? "왼쪽" : "오른쪽"}으로 미끄러지고 색이 바뀜 (${ms}ms)`,
    hint: "하트나 스위치를 눌러 보세요",
  },
  en: {
    label: "Response time",
    options: ["70ms (Carbon fast-01)", "100ms (Nielsen Norman Group)", "400ms (slow)", "1000ms (comparison: too slow)"],
    caption: (ms: number) => `Response ${ms}ms · ease-out`,
    like: "Like",
    likeLog: (liked: boolean, ms: number) => `Trigger: pressed Like → Feedback: the heart ${liked ? "empties" : "fills"}, grows slightly and settles back (${ms}ms)`,
    notify: "Get notifications",
    switchLog: (on: boolean, ms: number) => `Trigger: pressed the switch → Feedback: the thumb slides ${on ? "left" : "right"} and the color changes (${ms}ms)`,
    hint: "Try pressing the heart or the switch",
  },
};

/** 마이크로인터랙션: 트리거(누름) → 피드백(하트가 차며 살짝 커짐, 스위치 손잡이 이동). 반응 시간을 바꿔 비교한다. */
export function Microinteraction({ locale = "ko" }: { locale?: Locale }) {
  const x = MICRO_TEXT[locale];
  const [ms, setMs] = useState(100);
  const [liked, setLiked] = useState(false);
  const [on, setOn] = useState(false);
  const [log, setLog] = useState("");
  const heart = useRef<SVGSVGElement>(null);
  const id = useId();
  return (
    <div>
      <Controls>
        <Select
          label={x.label}
          value={ms}
          options={[70, 100, 400, 1000].map((value, i) => ({ value, label: x.options[i] }))}
          onChange={setMs}
        />
      </Controls>
      <figure data-stage className="mt-4 min-w-0">
        <figcaption className="text-sm font-medium text-ink-muted">{x.caption(ms)}</figcaption>
        <div className="mt-2 flex flex-wrap items-center gap-6 rounded-xl bg-surface p-4">
          <button
            type="button"
            aria-pressed={liked}
            aria-label={x.like}
            onClick={() => {
              setLiked(!liked);
              heart.current?.animate([{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }], { duration: ms, easing: "ease-out" });
              setLog(x.likeLog(liked, ms));
            }}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-line px-3 text-sm font-semibold"
          >
            <svg ref={heart} aria-hidden="true" viewBox="0 0 24 24" className={`size-5 ${liked ? "text-accent" : "text-ink-muted"}`}>
              <path
                d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
                fill={liked ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="tabular-nums">{liked ? 13 : 12}</span>
          </button>
          <span className="flex items-center gap-2">
            <span id={`${id}-sw`} className="text-sm font-semibold">
              {x.notify}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-labelledby={`${id}-sw`}
              onClick={() => {
                setOn(!on);
                setLog(x.switchLog(on, ms));
              }}
              className={`relative h-8 w-[52px] shrink-0 rounded-full ${on ? "bg-accent" : "bg-ink-muted"}`}
              style={{ transition: `background-color ${ms}ms ease-out` }}
            >
              <span
                data-thumb
                style={{ transition: `transform ${ms}ms ease-out` }}
                className={`absolute top-1 left-1 size-6 rounded-full bg-surface shadow ${on ? "translate-x-5" : ""}`}
              />
            </button>
          </span>
        </div>
        <p className="mt-2 min-h-5 text-sm text-ink-muted" aria-live="polite">
          {log || x.hint}
        </p>
      </figure>
    </div>
  );
}

const REDUCED_TEXT = {
  ko: {
    os: (on: boolean) => `기기 설정: 움직임 줄이기 ${on ? "켜짐" : "꺼짐"} — 이 페이지는 설정을 읽기만 하고 바꾸지 않아요.`,
    local: "이 체험 안에서 움직임 줄이기",
    captionReduced: "줄임: 이동·확대 없이 투명도만, 띠는 멈춤",
    captionNormal: "보통: 옆에서 커지며 들어옴, 띠는 흐름",
    triggered: "조작으로 일어나는 움직임 (WCAG 2.3.3)",
    replay: "다시 재생",
    card: "새 카드가 들어왔어요",
    auto: "저절로 5초 넘게 움직이는 띠 (WCAG 2.2.2)",
    resume: "움직이기",
    pause: "멈춤",
    chips: ["오늘 배송", "무료 반품", "적립 2배", "새 상품"],
  },
  en: {
    os: (on: boolean) => `Device setting: Reduce motion ${on ? "on" : "off"} — this page only reads the setting and never changes it.`,
    local: "Reduce motion in this demo",
    captionReduced: "Reduced: opacity only, no movement or scaling; the band stops",
    captionNormal: "Normal: slides in from the side while growing; the band flows",
    triggered: "Motion triggered by interaction (WCAG 2.3.3)",
    replay: "Replay",
    card: "A new card arrived",
    auto: "A band that moves on its own for more than 5 seconds (WCAG 2.2.2)",
    resume: "Play",
    pause: "Pause",
    chips: ["Same-day delivery", "Free returns", "2x points", "New arrivals"],
  },
};

/** 움직임 줄이기: 기기 설정은 읽기만 하고, '이 체험 안에서 줄이기' 스위치로 같은 장면이 어떻게 바뀌는지 보여 준다. */
export function ReducedMotion({ locale = "ko" }: { locale?: Locale }) {
  const x = REDUCED_TEXT[locale];
  const os = useReducedMotion();
  // 스위치를 누르기 전에는 기기 설정을 따른다
  const [override, setOverride] = useState<boolean | null>(null);
  const local = override ?? os;
  const [paused, setPaused] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const id = useId();

  // 조작으로 일어나는 움직임(2.3.3): 줄이면 이동·확대를 빼고 투명도만(MDN 예의 '디졸브'처럼)
  const play = (reduce = local) => {
    const el = card.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      reduce
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: "translateX(-80px) scale(0.8)" },
            { opacity: 1, transform: "none" },
          ],
      { duration: reduce ? 200 : 700, easing: "ease-out", fill: "backwards" },
    );
  };
  useEffect(() => {
    if (!local) play(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [local]);

  // 저절로 계속 움직이는 띠(2.2.2): 줄이면 서 있고, 설정과 별개로 멈춤 버튼이 있다
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (local || paused) return;
    const a = el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }], { duration: 8000, iterations: Infinity });
    return () => a.cancel();
  }, [local, paused]);

  return (
    <div>
      <p data-os className="text-sm text-ink-muted">
        {x.os(os)}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <span id={`${id}-local`} className="text-sm font-bold">
          {x.local}
        </span>
        <button
          type="button"
          role="switch"
          aria-checked={local}
          aria-labelledby={`${id}-local`}
          onClick={() => setOverride(!local)}
          className={`relative h-8 w-[52px] shrink-0 rounded-full ${local ? "bg-accent" : "bg-ink-muted"}`}
        >
          <span className={`absolute top-1 left-1 size-6 rounded-full bg-surface shadow ${local ? "translate-x-5" : ""}`} />
        </button>
      </div>
      <figure data-stage className="mt-4 min-w-0 space-y-4">
        <figcaption className="text-sm font-medium text-ink-muted">{local ? x.captionReduced : x.captionNormal}</figcaption>
        <div className="rounded-xl bg-surface p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold">{x.triggered}</p>
            <button type="button" onClick={() => play()} className={secondaryBtn}>
              {x.replay}
            </button>
          </div>
          <div className="mt-2 overflow-hidden">
            <div ref={card} data-card className="w-fit rounded-xl bg-accent-soft px-4 py-3 font-semibold">
              {x.card}
            </div>
          </div>
        </div>
        <div className="rounded-xl bg-surface p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-bold">{x.auto}</p>
            <button type="button" onClick={() => setPaused(!paused)} className={secondaryBtn} disabled={local}>
              {paused ? x.resume : x.pause}
            </button>
          </div>
          <div className="mt-2 overflow-hidden">
            <div ref={strip} data-strip className="flex w-max">
              {[0, 1].map((copy) => (
                <span key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
                  {x.chips.map((w) => (
                    <span key={w} className="mr-3 rounded-full bg-plate px-3 py-1 text-sm font-semibold whitespace-nowrap">
                      {w}
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </figure>
    </div>
  );
}
