"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { Live, Pills, useTimers } from "./ux";
import { panel } from "./ui";

// T-15 상호작용 상태: 하나의 버튼·입력칸에서 상태를 직접 바꿔 본다. 호버·눌림은 실제 포인터로,
// 비활성·읽기 전용·aria-disabled는 키보드 초점·복사·폼 제출로, 로딩은 aria-busy와 낭독 글로 체험한다.

const note = "mt-2 text-xs text-ink-muted";
const box = "rounded-xl border border-line bg-surface p-3";
// 체험용 파랑 버튼(흰 글자 대비 4.5:1 이상): 기본 → 호버 한 단계 → 눌림 두 단계
const btn =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const BLUE = "bg-[#3a50c8] text-white";
const ring = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Spinner({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`inline-block size-4 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin ${className}`} />;
}

/* ───────── 상호작용 상태: 한 버튼의 상태가 겹쳐 바뀐다 ───────── */

const INTERACTION_TEXT = {
  ko: {
    disabled: "비활성",
    base: "기본",
    selected: "선택",
    hover: "호버",
    focus: "초점",
    press: "눌림",
    following: "✓ 팔로잉",
    follow: "팔로우",
    now: "지금 상태: ",
    toggle: "비활성으로 만들기 (aria-disabled — 초점은 남아요)",
    note: "버튼에 마우스를 올리고, 누르고, Tab으로 와 보세요. 누르면 선택(팔로잉)이 켜지고 꺼져요. 머티리얼 3: 상태는 겹칠 수 있어요 — 선택 + 호버처럼.",
  },
  en: {
    disabled: "Disabled",
    base: "Enabled",
    selected: "Selected",
    hover: "Hover",
    focus: "Focus",
    press: "Pressed",
    following: "✓ Following",
    follow: "Follow",
    now: "Current state: ",
    toggle: "Make it disabled (aria-disabled — focus stays)",
    note: "Hover over the button, press it, and Tab to it. Pressing turns selection (Following) on and off. Material 3: states can overlap — like selected + hover.",
  },
};

export function InteractionStates({ locale = "ko" }: { locale?: Locale }) {
  const t = INTERACTION_TEXT[locale];
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [press, setPress] = useState(false);
  const [selected, setSelected] = useState(false);
  const [disabled, setDisabled] = useState(false);
  // 머티리얼 3: 비활성 컴포넌트는 누르거나 올려도 상태가 바뀌지 않는다 — 초점(aria-disabled라 남음)만 표시
  const states = [disabled ? t.disabled : t.base, selected && t.selected, !disabled && hover && t.hover, focus && t.focus, !disabled && press && t.press].filter(Boolean).join(" + ");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex h-28 items-center justify-center rounded-xl bg-white">
        <button
          type="button"
          aria-pressed={selected}
          aria-disabled={disabled || undefined}
          onPointerEnter={() => setHover(true)}
          onPointerLeave={() => {
            setHover(false);
            setPress(false);
          }}
          onPointerDown={() => setPress(true)}
          onPointerUp={() => setPress(false)}
          onKeyDown={(e) => (e.key === " " || e.key === "Enter") && setPress(true)}
          onKeyUp={() => setPress(false)}
          onFocus={(e) => setFocus(e.currentTarget.matches(":focus-visible"))}
          onBlur={() => setFocus(false)}
          onClick={() => !disabled && setSelected((v) => !v)}
          className={`${btn} ${disabled ? "cursor-not-allowed bg-[#c6c6cc] text-[#4b4b52]" : `${selected ? "bg-[#22328a] text-white" : BLUE} hover:bg-[#2f42a8] active:bg-[#1b2870]`}`}
        >
          {selected ? t.following : t.follow}
        </button>
      </div>
      {/* 포인터를 옮길 때마다 바뀌는 글이라 라이브 영역으로 두지 않는다(눈으로 보는 사람용) */}
      <p data-states className="mt-3 min-h-5 text-sm font-semibold">
        {t.now}{states}
      </p>
      <label className="mt-2 flex items-center gap-2 text-sm font-semibold">
        <input type="checkbox" checked={disabled} onChange={(e) => setDisabled(e.target.checked)} className="size-4" />
        {t.toggle}
      </label>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 호버 상태: 지연 없음 vs 150ms 지연 ───────── */

const HOVER_TEXT = {
  ko: {
    cells: ["사진", "동영상", "음악", "문서", "기타"],
    delay: (ms: number) => `${ms}ms 지연`,
    noDelay: "지연 없음",
    count: " · 색이 바뀐 횟수 ",
    lead: "마우스를 두 줄 위로 빠르게 가로질러 움직여 보세요.",
    device: "이 기기: ",
    checking: "확인 중",
    can: "마우스처럼 호버할 수 있어요 (hover: hover)",
    cannot: "호버가 없어요 — 터치에서는 호버 상태를 볼 수 없어요",
    note: "닐슨 노먼 그룹: 지나가다 생기는 원치 않는 색 변화를 막으려면 약 150–200ms의 지연을 둔다. 키보드로는 호버가 생기지 않아요 — Tab으로 오면 초점 윤곽이 대신 보여요.",
  },
  en: {
    cells: ["Photos", "Videos", "Music", "Docs", "Other"],
    delay: (ms: number) => `${ms}ms delay`,
    noDelay: "No delay",
    count: " · Times the color changed ",
    lead: "Move the mouse quickly across both rows.",
    device: "This device: ",
    checking: "Checking",
    can: "Can hover like a mouse (hover: hover)",
    cannot: "No hover — on touch you can't see the hover state",
    note: "Nielsen Norman Group: to prevent unwanted color changes as the pointer passes by, add a delay of about 150–200ms. The keyboard doesn't create hover — Tab to an item and the focus outline shows instead.",
  },
};

function HoverRow({ delay, locale }: { delay: number; locale: Locale }) {
  const t = HOVER_TEXT[locale];
  const [lit, setLit] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const enter = (i: number) => {
    clearTimeout(timer.current);
    const on = () => {
      setLit(i);
      setCount((c) => c + 1);
    };
    if (delay) timer.current = setTimeout(on, delay);
    else on();
  };
  return (
    <div className={box}>
      <p className="text-xs font-bold text-ink-muted">
        {delay ? t.delay(delay) : t.noDelay}{t.count}<span className="tabular-nums" data-count={delay}>{count}</span>
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5" onPointerLeave={() => (clearTimeout(timer.current), setLit(null))}>
        {t.cells.map((c, i) => (
          <button
            key={c}
            type="button"
            onPointerEnter={() => enter(i)}
            className={`h-10 rounded-lg px-3 text-sm font-semibold ${ring} ${lit === i ? "bg-[#d9dcf5] text-[#1b2870]" : "bg-plate text-ink"}`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}

export function HoverState({ locale = "ko" }: { locale?: Locale }) {
  const t = HOVER_TEXT[locale];
  const [canHover, setCanHover] = useState<boolean | null>(null);
  useEffect(() => {
    const m = matchMedia("(hover: hover)");
    const on = () => setCanHover(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className="text-sm font-bold">{t.lead}</p>
      <div className="mt-3 space-y-2">
        <HoverRow delay={0} locale={locale} />
        <HoverRow delay={150} locale={locale} />
      </div>
      <p className="mt-2 text-sm">
        {t.device}{canHover === null ? t.checking : canHover ? t.can : t.cannot}
      </p>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 눌림 상태: 반응 있음 vs 없음, 그리고 눌린 채 남는 토글 ───────── */

const PRESSED_TEXT = {
  ko: {
    with: "눌림 반응 있음 (:active)",
    without: "눌림 반응 없음",
    add: "담기",
    live: (a: number, b: number) => `누른 횟수 — 반응 있음 ${a}번, 반응 없음 ${b}번.`,
    toggleCap: "비교: 눌린 채 남는 토글 버튼 (aria-pressed)",
    bold: "굵게",
    on: "켜짐 — 손을 떼도 남아요",
    off: "꺼짐",
    note: "마우스·터치로 꾹 누르거나, Tab으로 와서 Space를 누르고 있어 보세요. 닐슨 노먼 그룹: 눌림은 100–150ms 안에 보여야 하고, 늦으면 사용자가 여러 번 누른다.",
  },
  en: {
    with: "With pressed feedback (:active)",
    without: "No pressed feedback",
    add: "Add to cart",
    live: (a: number, b: number) => `Presses — with feedback ${a}, without feedback ${b}.`,
    toggleCap: "Comparison: a toggle button that stays pressed (aria-pressed)",
    bold: "Bold",
    on: "On — stays after you let go",
    off: "Off",
    note: "Press and hold with a mouse or touch, or Tab to a button and hold Space. Nielsen Norman Group: the pressed state should show within 100–150ms; if it's late, people press several times.",
  },
};

export function PressedState({ locale = "ko" }: { locale?: Locale }) {
  const t = PRESSED_TEXT[locale];
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [on, setOn] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="grid grid-cols-2 gap-2">
        <div className={box}>
          <p className="text-xs font-bold text-ink-muted">{t.with}</p>
          <button type="button" onClick={() => setA((n) => n + 1)} className={`${btn} ${BLUE} mt-2 w-full transition-transform duration-75 active:scale-[0.97] active:bg-[#1b2870] motion-reduce:transition-none motion-reduce:active:scale-100`}>
            {t.add}
          </button>
        </div>
        <div className={box}>
          <p className="text-xs font-bold text-ink-muted">{t.without}</p>
          <button type="button" onClick={() => setB((n) => n + 1)} className={`${btn} ${BLUE} mt-2 w-full`}>
            {t.add}
          </button>
        </div>
      </div>
      <Live className="mt-2">{t.live(a, b)}</Live>
      <div className={`${box} mt-2`}>
        <p className="text-xs font-bold text-ink-muted">{t.toggleCap}</p>
        <button type="button" aria-pressed={on} onClick={() => setOn((v) => !v)} className={`mt-2 h-10 rounded-lg border px-4 text-sm font-bold ${ring} ${on ? "border-[#22328a] bg-[#22328a] text-white" : "border-line bg-surface text-ink"}`}>
          {t.bold}
        </button>
        <span className="ml-2 text-sm">{on ? t.on : t.off}</span>
      </div>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 비활성 상태: disabled vs aria-disabled ───────── */

const DISABLED_TEXT = {
  ko: {
    notRun: "실행되지 않았어요 — 약관에 동의하면 가입할 수 있어요.",
    joined: "가입했어요(체험).",
    legend: "비활성 구현",
    disabledAttr: "disabled 속성",
    agreeFocus: "약관 동의",
    agree: "약관에 동의해요",
    join: "가입하기",
    nextFocus: "다음 칸(취소)",
    cancel: "취소",
    reason: "약관에 동의하면 가입할 수 있어요.",
    focusNow: "지금 초점: ",
    outside: "체험 밖",
    note: "동의 칸에서 Tab을 눌러 보세요. disabled 속성이면 ‘가입하기’를 건너뛰고(탭 순서에서 빠짐), aria-disabled면 멈추지만 눌러도 실행되지 않아요(USWDS).",
  },
  en: {
    notRun: "Nothing happened — agree to the terms to sign up.",
    joined: "Signed up (demo).",
    legend: "Disabled implementation",
    disabledAttr: "disabled attribute",
    agreeFocus: "Terms checkbox",
    agree: "I agree to the terms",
    join: "Sign up",
    nextFocus: "Next control (Cancel)",
    cancel: "Cancel",
    reason: "Agree to the terms to sign up.",
    focusNow: "Current focus: ",
    outside: "Outside the demo",
    note: "Press Tab from the checkbox. With the disabled attribute, focus skips ‘Sign up’ (it leaves the tab order); with aria-disabled, focus stops on it but pressing it does nothing (USWDS).",
  },
};

export function DisabledState({ locale = "ko" }: { locale?: Locale }) {
  const x = DISABLED_TEXT[locale];
  const [agreed, setAgreed] = useState(false);
  const [how, setHow] = useState<"disabled" | "aria">("aria");
  const [msg, setMsg] = useState("");
  const [focused, setFocused] = useState("");
  const reason = useId();
  const off = !agreed;
  const tryJoin = () => setMsg(off ? x.notRun : x.joined);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills legend={x.legend} value={how} options={[{ value: "aria", label: "aria-disabled" }, { value: "disabled", label: x.disabledAttr }]} onChange={(v) => (setHow(v), setMsg(""))} />
      <div className={`${box} mt-3`}>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={agreed} onChange={(e) => (setAgreed(e.target.checked), setMsg(""))} onFocus={() => setFocused(x.agreeFocus)} onBlur={() => setFocused("")} className="size-4" />
          {x.agree}
        </label>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={how === "disabled" && off}
            aria-disabled={how === "aria" && off ? true : undefined}
            aria-describedby={off ? reason : undefined}
            onClick={tryJoin}
            onFocus={() => setFocused(x.join)}
            onBlur={() => setFocused("")}
            className={`${btn} ${off ? "cursor-not-allowed bg-[#c6c6cc] text-[#4b4b52]" : `${BLUE} hover:bg-[#2f42a8]`}`}
          >
            {x.join}
          </button>
          <button type="button" onFocus={() => setFocused(x.nextFocus)} onBlur={() => setFocused("")} className={`h-11 rounded-lg border border-line px-4 text-sm font-semibold ${ring}`}>
            {x.cancel}
          </button>
        </div>
        {off && (
          <p id={reason} className="mt-2 text-sm">
            {x.reason}
          </p>
        )}
      </div>
      <p className="mt-2 min-h-5 text-sm font-semibold">
        {x.focusNow}
        {focused || x.outside}
      </p>
      <Live>{msg}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 읽기 전용 상태: readonly vs disabled — 초점·복사·폼 제출 ───────── */

const READONLY_TEXT = {
  ko: {
    sent: (data: string[]) => (data.length ? `보낸 값: ${data.join(", ")}. 비활성 칸은 빠졌어요.` : "보낸 값이 없어요."),
    ro: "주문 번호 (읽기 전용)",
    roName: "읽기전용",
    roField: "읽기 전용 칸",
    dis: "주문 번호 (비활성)",
    disName: "비활성",
    send: "보내기",
    focus: "지금 초점: ",
    outside: "체험 밖",
    note: "두 칸의 글자를 골라 복사하고 지우려 해 보세요. Tab은 읽기 전용 칸에만 멈춰요. MDN: 비활성 컨트롤은 초점을 받지 못하고 폼과 함께 제출되지 않는다. 카본: 읽기 전용 글자 색은 기본 상태와 같게.",
  },
  en: {
    sent: (data: string[]) => (data.length ? `Sent: ${data.join(", ")}. The disabled field was left out.` : "Nothing was sent."),
    ro: "Order number (read-only)",
    roName: "readonly",
    roField: "Read-only field",
    dis: "Order number (disabled)",
    disName: "disabled",
    send: "Send",
    focus: "Focus now: ",
    outside: "outside the demo",
    note: "Try selecting, copying and deleting the text in both fields. Tab stops only at the read-only field. MDN: disabled controls can't receive focus and aren't submitted with the form. Carbon: keep read-only text the same color as the default state.",
  },
};

export function ReadOnlyState({ locale = "ko" }: { locale?: Locale }) {
  const x = READONLY_TEXT[locale];
  const [sent, setSent] = useState("");
  const [focused, setFocused] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = [...new FormData(e.currentTarget).entries()].map(([k, v]) => `${k}=${v}`);
    setSent(x.sent(data));
  };
  const field = "mt-1 h-10 w-full rounded-lg border px-3 text-sm";
  return (
    <form onSubmit={submit} className={`${panel} mx-auto max-w-md`}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-bold">
          {x.ro}
          <input name={x.roName} readOnly defaultValue="A-1024" onFocus={() => setFocused(x.roField)} onBlur={() => setFocused("")} className={`${field} border-line bg-transparent text-ink ${ring}`} />
        </label>
        <label className="text-sm font-bold text-ink-muted">
          {x.dis}
          <input name={x.disName} disabled defaultValue="A-1024" className={`${field} border-line bg-plate text-ink-muted opacity-60`} />
        </label>
      </div>
      <button type="submit" onFocus={() => setFocused(x.send)} onBlur={() => setFocused("")} className={`${btn} ${BLUE} mt-3`}>
        {x.send}
      </button>
      <p className="mt-2 min-h-5 text-sm font-semibold">{x.focus}{focused || x.outside}</p>
      <Live>{sent}</Live>
      <p className={note}>{x.note}</p>
    </form>
  );
}

/* ───────── 선택됨 상태: aria-selected · checked · aria-pressed, 그리고 초점과 고름 ───────── */

const VIEWS = ["목록", "격자", "지도"];

const SELECTED_TEXT = {
  ko: {
    views: VIEWS,
    tabsCap: "고름 — 탭 (aria-selected, 화살표로 초점만 옮기고 Enter·Space로 고름)",
    tablist: "보기 방식",
    chosen: "고른 보기: ",
    focusIs: (v: string) => ` · 초점은 ‘${v}’ — 둘은 따로예요.`,
    check: "체크 — 지도에 교통 정보 (checked)",
    toggle: "눌린 토글 — 즐겨찾기 (aria-pressed)",
    live: (v: string, checked: boolean, pressed: boolean) =>
      `탭 ‘${v}’ 선택됨(aria-selected), 교통 정보 ${checked ? "체크됨" : "체크 안 됨"}(checked), 즐겨찾기 ${pressed ? "눌림" : "안 눌림"}(aria-pressed).`,
    note: "고른 탭은 굵은 글자 + 아래 막대로 — 색만으로 알리지 않아요. WAI-ARIA 1.2는 세 속성을 따로 정의해요.",
  },
  en: {
    views: ["List", "Grid", "Map"],
    tabsCap: "Selection — tabs (aria-selected; arrow keys only move focus, Enter or Space selects)",
    tablist: "View",
    chosen: "Selected view: ",
    focusIs: (v: string) => ` · Focus is on ‘${v}’ — the two are separate.`,
    check: "Checkbox — traffic on the map (checked)",
    toggle: "Pressed toggle — favorite (aria-pressed)",
    live: (v: string, checked: boolean, pressed: boolean) =>
      `Tab ‘${v}’ selected (aria-selected), traffic ${checked ? "checked" : "not checked"} (checked), favorite ${pressed ? "pressed" : "not pressed"} (aria-pressed).`,
    note: "The selected tab uses bold text plus a bar underneath — not color alone. WAI-ARIA 1.2 defines the three attributes separately.",
  },
};

export function SelectedState({ locale = "ko" }: { locale?: Locale }) {
  const t = SELECTED_TEXT[locale];
  const [sel, setSel] = useState(0);
  const [cur, setCur] = useState(0);
  const [checked, setChecked] = useState(false);
  const [pressed, setPressed] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const move = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (cur + d + VIEWS.length) % VIEWS.length;
    setCur(n);
    tabs.current[n]?.focus();
  };
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <div className={box}>
        <p className="text-xs font-bold text-ink-muted">{t.tabsCap}</p>
        <div role="tablist" aria-label={t.tablist} onKeyDown={move} className="mt-2 flex gap-1 border-b border-line">
          {t.views.map((v, i) => (
            <button
              key={v}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              aria-selected={sel === i}
              tabIndex={cur === i ? 0 : -1}
              onClick={() => (setSel(i), setCur(i))}
              className={`-mb-px h-10 border-b-[3px] px-3 text-sm ${ring} ${sel === i ? "border-[#3a50c8] font-bold text-ink" : "border-transparent font-medium text-ink-muted"}`}
            >
              {v}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm">
          {t.chosen}<b>{t.views[sel]}</b>{t.focusIs(t.views[cur])}
        </p>
      </div>
      <div className={`${box} flex flex-wrap items-center gap-4`}>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={checked} onChange={(e) => setChecked(e.target.checked)} className="size-4" />
          {t.check}
        </label>
        <button type="button" aria-pressed={pressed} onClick={() => setPressed((v) => !v)} className={`h-10 rounded-lg border px-3 text-sm font-bold ${ring} ${pressed ? "border-[#22328a] bg-[#22328a] text-white" : "border-line bg-surface text-ink"}`}>
          {pressed ? "✓ " : ""}{t.toggle}
        </button>
      </div>
      <Live>{t.live(t.views[sel], checked, pressed)}</Live>
      <p className={note}>{t.note}</p>
    </div>
  );
}

/* ───────── 로딩 상태: aria-busy + 글 바꾸기 + 다시 누르기 막기 ───────── */

const LOADING_TEXT = {
  ko: {
    saving: "저장하는 중…",
    saved: "저장했어요.",
    legend: "처리 중 다시 누르기",
    block: "막기",
    allow: "막지 않기",
    save: "저장",
    sent: "보낸 저장 요청 ",
    sentUnit: "번 · 무시한 누름 ",
    ignoredUnit: "번",
    note: "저장 중에 여러 번 눌러 보세요. 닐슨 노먼 그룹: 로딩은 기본 상태 모습에 이름 왼쪽 스피너를 더한다. 버튼에는 aria-busy, 결과는 role=status 글로 알려요(이 사전의 체험). 움직임 줄이기면 스피너가 돌지 않아요.",
  },
  en: {
    saving: "Saving…",
    saved: "Saved.",
    legend: "Pressing again while busy",
    block: "Block",
    allow: "Allow",
    save: "Save",
    sent: "Save requests sent: ",
    sentUnit: " · Presses ignored: ",
    ignoredUnit: "",
    note: "Try pressing it several times while it saves. Nielsen Norman Group: a loading state is the default look plus a spinner to the left of the label. The button gets aria-busy and the result is announced as role=status text (this glossary's demo). With reduced motion on, the spinner doesn't spin.",
  },
};

export function LoadingState({ locale = "ko" }: { locale?: Locale }) {
  const x = LOADING_TEXT[locale];
  const [guard, setGuard] = useState<"on" | "off">("on");
  const [busy, setBusy] = useState(false);
  const [requests, setRequests] = useState(0);
  const [ignored, setIgnored] = useState(0);
  const [msg, setMsg] = useState("");
  const t = useTimers();
  const save = () => {
    if (busy && guard === "on") {
      setIgnored((n) => n + 1);
      return;
    }
    setRequests((n) => n + 1);
    setBusy(true);
    setMsg(x.saving);
    t.clear();
    t.after(2000, () => {
      setBusy(false);
      setMsg(x.saved);
    });
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills legend={x.legend} value={guard} options={[{ value: "on", label: x.block }, { value: "off", label: x.allow }]} onChange={(v) => (setGuard(v), setRequests(0), setIgnored(0))} />
      <div className="mt-3 flex h-24 items-center justify-center rounded-xl bg-white">
        <button type="button" aria-busy={busy} onClick={save} className={`${btn} ${BLUE} min-w-40 hover:bg-[#2f42a8]`}>
          {busy && <Spinner />}
          {busy ? x.saving : x.save}
        </button>
      </div>
      <p className="mt-2 text-sm">
        {x.sent}
        <span className="tabular-nums">{requests}</span>
        {x.sentUnit}
        <span className="tabular-nums">{ignored}</span>
        {x.ignoredUnit}
      </p>
      <Live>{msg}</Live>
      <p className={note}>{x.note}</p>
    </div>
  );
}

/* ───────── 방문한 링크: 방문 색 구분 있음 vs 없음 ───────── */

const POSTS = ["환불은 언제 되나요", "배송지 바꾸기", "쿠폰 쓰는 법", "회원 탈퇴"];

const VISITED_TEXT = {
  ko: {
    posts: POSTS,
    legend: "방문한 링크 색",
    on: "구분함",
    off: "같은 색",
    href: "#도움말-",
    live: (n: number, lost: boolean) => `읽은 글 ${n}개${lost ? " — 같은 색이라 어느 것을 읽었는지 알 수 없어요" : ""}.`,
    reset: "처음부터",
    note: "이 사전의 체험은 방문을 흉내 내요 — 실제 :visited는 브라우저 방문 기록으로 정해지고 색만 바꿀 수 있어요(MDN). 닐슨 노먼 그룹: 같은 색이면 사람들이 길을 잃고 같은 곳을 맴돈다.",
  },
  en: {
    posts: ["When will I get my refund?", "Change the shipping address", "How to use a coupon", "Delete your account"],
    legend: "Visited link color",
    on: "Distinct",
    off: "Same color",
    href: "#help-",
    live: (n: number, lost: boolean) => `Articles read: ${n}${lost ? " — with the same color, you can't tell which ones you've read" : ""}.`,
    reset: "Start over",
    note: "This glossary's demo simulates visits — a real :visited comes from the browser's history, and only its color can change (MDN). Nielsen Norman Group: with the same color, people get lost and circle back to the same places.",
  },
};

export function VisitedLink({ locale = "ko" }: { locale?: Locale }) {
  const t = VISITED_TEXT[locale];
  const [distinct, setDistinct] = useState<"on" | "off">("on");
  const [visited, setVisited] = useState<number[]>([]);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <Pills legend={t.legend} value={distinct} options={[{ value: "on", label: t.on }, { value: "off", label: t.off }]} onChange={setDistinct} />
      <ul className={`${box} mt-3 space-y-2`}>
        {t.posts.map((p, i) => {
          const v = visited.includes(i);
          return (
            <li key={p}>
              <a
                href={`${t.href}${i + 1}`}
                data-visited={v || undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setVisited((xs) => (xs.includes(i) ? xs : [...xs, i]));
                }}
                className={`text-[15px] font-semibold underline underline-offset-4 ${ring} ${v && distinct === "on" ? "text-[#7b3fbf] dark:text-[#c39bf2]" : "text-accent"}`}
              >
                {p}
              </a>
            </li>
          );
        })}
      </ul>
      <Live className="mt-2">{t.live(visited.length, !!visited.length && distinct === "off")}</Live>
      <button type="button" onClick={() => setVisited([])} className={`mt-1 h-9 rounded-lg border border-line px-3 text-sm font-semibold ${ring}`}>
        {t.reset}
      </button>
      <p className={note}>{t.note}</p>
    </div>
  );
}
