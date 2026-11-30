"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 입력 묶음(T-05 묶음 2)의 조작 UI. 실제 전송 없이 체험만 한다.

export const field = "h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink focus:border-accent";
export const labelCls = "block text-sm font-bold text-ink-muted";

export const Status = ({ children }: { children: ReactNode }) => (
  <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
    {children}
  </p>
);

/** 상세 창 안에서 Esc가 창까지 닫지 않게 */
export const stop = (e: KeyboardEvent) => {
  e.preventDefault();
  e.stopPropagation();
};

const TEXTAREA_TEXT = {
  ko: {
    sent: "문의를 보냈어요 (체험용이라 실제로 보내지 않아요)",
    empty: "내용을 적어 주세요",
    label: "문의 내용",
    placeholder: "Enter를 누르면 줄이 바뀌어요",
    over: (max: number, n: number) => `⚠ ${max}자까지 쓸 수 있어요 (${n}자 넘음)`,
    count: (n: number, max: number) => `${n} / ${max}자`,
    send: "보내기",
  },
  en: {
    sent: "Message sent (this is a demo, so nothing was actually sent)",
    empty: "Please write a message",
    label: "Message",
    placeholder: "Enter starts a new line",
    over: (max: number, n: number) => `⚠ ${max} characters max (${n} over)`,
    count: (n: number, max: number) => `${n} / ${max}`,
    send: "Send",
  },
};

export function Textarea({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXTAREA_TEXT[locale];
  const id = useId();
  const MAX = 200;
  const [v, setV] = useState("");
  const [msg, setMsg] = useState("");
  const over = v.length > MAX;
  return (
    <form
      noValidate
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        setMsg(over ? "" : v.trim() ? x.sent : x.empty);
      }}
      className={`${panel} mx-auto max-w-md`}
    >
      <label htmlFor={id} className={labelCls}>
        {x.label}
      </label>
      <textarea
        id={id}
        rows={5}
        value={v}
        aria-invalid={over || undefined}
        aria-describedby={`${id}-count`}
        onChange={(e) => setV(e.target.value)}
        placeholder={x.placeholder}
        className="mt-2 w-full resize-y rounded-xl border border-line bg-surface p-3 text-base text-ink focus:border-accent aria-invalid:border-2 aria-invalid:border-ink"
      />
      <p id={`${id}-count`} className={`mt-1 text-right text-sm tabular-nums ${over ? "font-semibold text-ink" : "text-ink-muted"}`}>
        {over ? x.over(MAX, v.length - MAX) : x.count(v.length, MAX)}
      </p>
      <button type="submit" className={`${primaryBtn} mt-2`}>
        {x.send}
      </button>
      <Status>{msg}</Status>
    </form>
  );
}

const PASSWORD_TEXT = {
  ko: { label: "비밀번호", hidden: "비밀번호를 가렸어요", shown: "비밀번호가 글자로 보여요", hide: "숨기기", show: "보기", hint: "8자 이상. 붙여넣기도 돼요." },
  en: { label: "Password", hidden: "Password hidden", shown: "Password is shown as text", hide: "Hide", show: "Show", hint: "At least 8 characters. Pasting works too." },
};

export function PasswordInput({ locale = "ko" }: { locale?: Locale }) {
  const x = PASSWORD_TEXT[locale];
  const id = useId();
  const [show, setShow] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={id} className={labelCls}>
        {x.label}
      </label>
      <div className="mt-2 flex gap-2">
        <input id={id} type={show ? "text" : "password"} autoComplete="current-password" aria-describedby={`${id}-hint`} className={field} />
        <button
          type="button"
          aria-controls={id}
          onClick={() => {
            setShow(!show);
            setMsg(show ? x.hidden : x.shown);
          }}
          className={`${secondaryBtn} h-11 shrink-0`}
        >
          {show ? x.hide : x.show}
        </button>
      </div>
      <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
        {x.hint}
      </p>
      <Status>{msg}</Status>
    </div>
  );
}

const OTP_TEXT = {
  ko: { ok: "확인됐어요", wrong: "번호가 맞지 않아요. 다시 넣어 주세요", label: "인증번호 6자리", hint: "체험용 번호는 123456 · 남은 시간 2:59" },
  en: { ok: "Verified", wrong: "That code doesn't match. Please enter it again", label: "6-digit verification code", hint: "The demo code is 123456 · Time left 2:59" },
};

export function OtpInput({ locale = "ko" }: { locale?: Locale }) {
  const x = OTP_TEXT[locale];
  const id = useId();
  const LEN = 6;
  const [v, setV] = useState("");
  const [focus, setFocus] = useState(false);
  const [msg, setMsg] = useState("");
  const onChange = (raw: string) => {
    const next = raw.replace(/\D/g, "").slice(0, LEN);
    setV(next);
    if (next.length < LEN) return setMsg("");
    if (next === "123456") setMsg(x.ok);
    else {
      setMsg(x.wrong);
      setV("");
    }
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={id} className={labelCls}>
        {x.label}
      </label>
      <div className="relative mt-2 flex gap-2">
        {Array.from({ length: LEN }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`grid h-12 flex-1 place-items-center rounded-xl border bg-surface text-xl font-bold tabular-nums ${
              focus && i === Math.min(v.length, LEN - 1) ? "border-2 border-accent" : "border-line"
            }`}
          >
            {v[i] ?? ""}
          </span>
        ))}
        {/* 속은 입력 하나: 붙여넣기·자동 채우기·지우기가 저절로 된다 */}
        <input
          id={id}
          value={v}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={LEN}
          aria-describedby={`${id}-hint`}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          className="absolute inset-0 h-full w-full cursor-text opacity-0"
        />
      </div>
      <p id={`${id}-hint`} className="mt-2 text-sm text-ink-muted">
        {x.hint}
      </p>
      <Status>{msg}</Status>
    </div>
  );
}

const TAG_INPUT_TEXT = {
  ko: {
    initial: ["디자인", "접근성"],
    dup: (t: string) => `'${t}'은(는) 이미 있는 태그예요`,
    full: (max: number) => `태그는 ${max}개까지예요`,
    added: (t: string) => `'${t}' 태그를 넣었어요`,
    removed: (t: string) => `'${t}' 태그를 뺐어요`,
    label: (n: number, max: number) => (
      <>
        태그 ({n}/{max})
      </>
    ),
    list: "넣은 태그",
    remove: (t: string) => `${t} 태그 빼기`,
    hint: "낱말을 치고 Enter나 쉼표. 빈 칸에서 Backspace는 마지막 태그 지우기.",
  },
  en: {
    initial: ["Design", "Accessibility"],
    dup: (t: string) => `'${t}' is already a tag`,
    full: (max: number) => `Up to ${max} tags`,
    added: (t: string) => `Added the '${t}' tag`,
    removed: (t: string) => `Removed the '${t}' tag`,
    label: (n: number, max: number) => (
      <>
        Tags ({n}/{max})
      </>
    ),
    list: "Added tags",
    remove: (t: string) => `Remove tag ${t}`,
    hint: "Type a word and press Enter or comma. Backspace in an empty field removes the last tag.",
  },
};

export function TagInput({ locale = "ko" }: { locale?: Locale }) {
  const x = TAG_INPUT_TEXT[locale];
  const id = useId();
  const MAX = 5;
  const [tags, setTags] = useState(x.initial);
  const [text, setText] = useState("");
  const [msg, setMsg] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const add = () => {
    const t = text.trim().replace(/^#/, "");
    if (!t) return;
    if (tags.includes(t)) return setMsg(x.dup(t));
    if (tags.length >= MAX) return setMsg(x.full(MAX));
    setTags([...tags, t]);
    setText("");
    setMsg(x.added(t));
  };
  const remove = (t: string) => {
    setTags(tags.filter((x) => x !== t));
    setMsg(x.removed(t));
    input.current?.focus(); // 사라진 버튼에 초점이 남지 않게
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label htmlFor={id} className={labelCls}>
        {x.label(tags.length, MAX)}
      </label>
      <div onClick={() => input.current?.focus()} className="mt-2 flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl border border-line bg-surface p-1.5 focus-within:border-accent">
        <ul aria-label={x.list} className="contents">
          {tags.map((t) => (
            <li key={t} className="flex h-8 items-center gap-1 rounded-full bg-accent-soft pr-1 pl-3 text-sm font-semibold text-accent">
              {t}
              <button type="button" aria-label={x.remove(t)} onClick={() => remove(t)} className="grid size-6 place-items-center rounded-full hover:bg-surface">
                ×
              </button>
            </li>
          ))}
        </ul>
        <input
          ref={input}
          id={id}
          value={text}
          aria-describedby={`${id}-hint`}
          onChange={(e) => setText(e.target.value.replace(",", ""))}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return; // 한글 조합 중 Enter는 글자 확정용
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add();
            } else if (e.key === "Backspace" && !text && tags.length) remove(tags[tags.length - 1]);
          }}
          className="h-8 min-w-24 flex-1 bg-transparent px-1 text-base text-ink outline-none"
        />
      </div>
      <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
        {x.hint}
      </p>
      <Status>{msg}</Status>
    </div>
  );
}

const RANGE_TEXT = {
  ko: {
    money: (n: number) => `${n}만 원`,
    min: "최소 가격",
    max: "최대 가격",
    label: "가격",
    note: (n: number) => `이 가격대 상품 ${n}개 · 손잡이를 끌거나 Tab으로 옮겨 ←/→, PageUp/PageDown`,
  },
  en: {
    money: (n: number) => `$${n * 10}`, // 1만 원 → $10 (1/1000 달러 관례)
    min: "Minimum price",
    max: "Maximum price",
    label: "Price",
    note: (n: number) => `${n} ${n === 1 ? "item" : "items"} in this price range · Drag a handle, or Tab to it and use ←/→, PageUp/PageDown`,
  },
};

export function RangeSlider({ locale = "ko" }: { locale?: Locale }) {
  const x = RANGE_TEXT[locale];
  const MIN = 0;
  const MAX = 50;
  const [lo, setLo] = useState(10);
  const [hi, setHi] = useState(30);
  const track = useRef<HTMLDivElement>(null);
  const won = x.money;
  const pct = (n: number) => ((n - MIN) / (MAX - MIN)) * 100;

  const thumb = (which: "lo" | "hi") => {
    const v = which === "lo" ? lo : hi;
    const [min, max] = which === "lo" ? [MIN, hi] : [lo, MAX]; // 서로 넘지 못한다
    const set = (n: number) => (which === "lo" ? setLo : setHi)(Math.max(min, Math.min(max, n)));
    const onKey = (e: KeyboardEvent) => {
      const to = { ArrowLeft: v - 1, ArrowDown: v - 1, ArrowRight: v + 1, ArrowUp: v + 1, PageDown: v - 5, PageUp: v + 5, Home: min, End: max }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      set(to);
    };
    const onMove = (e: ReactPointerEvent) => {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const r = track.current!.getBoundingClientRect();
      set(Math.round(MIN + ((e.clientX - r.left) / r.width) * (MAX - MIN)));
    };
    return (
      <div
        role="slider"
        tabIndex={0}
        aria-label={which === "lo" ? x.min : x.max}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-valuetext={won(v)}
        onKeyDown={onKey}
        onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
        onPointerMove={onMove}
        className="absolute top-1/2 size-7 -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full bg-surface shadow-[0_0_0_3px_var(--accent)]"
        style={{ left: `${pct(v)}%` }}
      />
    );
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="flex items-center justify-between">
        <p className={labelCls}>
          {x.label}
        </p>
        <p className="text-sm font-bold text-ink tabular-nums">
          {won(lo)} ~ {won(hi)}
        </p>
      </div>
      <div ref={track} className="relative mx-3.5 mt-5 mb-4 h-2 rounded-full bg-plate">
        <div className="absolute h-2 rounded-full bg-accent" style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }} />
        {thumb("lo")}
        {thumb("hi")}
      </div>
      <p className="text-sm text-ink-muted">
        {x.note(Math.max(0, Math.round((hi - lo) * 2.4)))}
      </p>
    </div>
  );
}

const SWATCH_HEX = ["#e5484d", "#f76b15", "#ffc53d", "#30a46c", "#0090ff", "#3e63dd", "#8e4ec6", "#8b8d98"];

const COLOR_TEXT = {
  ko: {
    names: ["빨강", "주황", "노랑", "초록", "하늘색", "남색", "보라", "회색"],
    custom: "직접 고른 색",
    label: "라벨 색",
    pick: "직접 고르기",
    preview: "미리보기",
    sample: "업무",
    chosen: "고른 색: ",
  },
  en: {
    names: ["Red", "Orange", "Yellow", "Green", "Sky blue", "Navy", "Purple", "Gray"],
    custom: "Custom color",
    label: "Label color",
    pick: "Custom",
    preview: "Preview",
    sample: "Work",
    chosen: "Selected color: ",
  },
};

export function ColorPicker({ locale = "ko" }: { locale?: Locale }) {
  const x = COLOR_TEXT[locale];
  const SWATCHES = SWATCH_HEX.map((hex, i) => ({ name: x.names[i], hex }));
  const id = useId();
  const [hex, setHex] = useState(SWATCHES[4].hex);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = SWATCHES.findIndex((s) => s.hex === hex);
  const focusIdx = idx < 0 ? 0 : idx;
  const name = idx < 0 ? x.custom : SWATCHES[idx].name;
  const onKey = (e: KeyboardEvent) => {
    const n = SWATCHES.length;
    const to = { ArrowRight: focusIdx + 1, ArrowDown: focusIdx + 1, ArrowLeft: focusIdx - 1, ArrowUp: focusIdx - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const i = (to + n) % n;
    setHex(SWATCHES[i].hex);
    refs.current[i]?.focus();
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      <div role="radiogroup" aria-labelledby={`${id}-l`} onKeyDown={onKey} className="mt-2 flex flex-wrap gap-2">
        {SWATCHES.map((s, i) => (
          <button
            key={s.hex}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={i === idx}
            aria-label={s.name}
            tabIndex={i === focusIdx ? 0 : -1}
            onClick={() => setHex(s.hex)}
            className="grid size-9 place-items-center rounded-full text-lg font-bold text-white ring-offset-2 ring-offset-surface aria-checked:ring-2 aria-checked:ring-ink"
            style={{ background: s.hex, textShadow: "0 1px 2px rgb(0 0 0 / 0.5)" }}
          >
            {i === idx && <span aria-hidden="true">✓</span>}
          </button>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {x.pick}
        </label>
        <input id={id} type="color" value={hex} onChange={(e) => setHex(e.target.value)} className="h-9 w-12 cursor-pointer rounded-lg border border-line bg-surface" />
        <code className="text-sm text-ink-muted">{hex}</code>
      </div>
      <p className="mt-3 flex items-center gap-2 text-sm">
        {x.preview}
        <span className="rounded-full px-3 py-1 text-sm font-semibold text-white" style={{ background: hex, textShadow: "0 1px 2px rgb(0 0 0 / 0.5)" }}>
          {x.sample}
        </span>
      </p>
      <Status>
        {x.chosen}
        {name}
      </Status>
    </div>
  );
}

const TIME_TEXT = {
  ko: {
    say: (h: number, m: number) => `${h < 12 ? "오전" : "오후"} ${h % 12 || 12}시${m ? ` ${m}분` : ""}`,
    set: (t: string) => `${t}에 울려요`,
    empty: "시간을 넣어 주세요",
    label: "알람 시간",
    hint: "시·분 칸에 숫자를 치거나 ↑/↓로 바꿔요",
    save: "저장",
  },
  en: {
    say: (h: number, m: number) => `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`,
    set: (t: string) => `The alarm will ring at ${t}`,
    empty: "Please enter a time",
    label: "Alarm time",
    hint: "Type digits in the hour and minute fields, or change them with ↑/↓",
    save: "Save",
  },
};

export function TimeInput({ locale = "ko" }: { locale?: Locale }) {
  const x = TIME_TEXT[locale];
  const id = useId();
  const [v, setV] = useState("07:30");
  const [msg, setMsg] = useState("");
  const say = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return x.say(h, m);
  };
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setMsg(v ? x.set(say(v)) : x.empty);
      }}
      className={`${panel} mx-auto max-w-sm`}
    >
      <label htmlFor={id} className={labelCls}>
        {x.label}
      </label>
      <input id={id} type="time" step={300} value={v} onChange={(e) => setV(e.target.value)} className={`${field.replace("w-full", "w-44")} mt-2 tabular-nums`} />
      <p className="mt-1 text-sm text-ink-muted">{x.hint}</p>
      <button type="submit" className={`${primaryBtn} mt-3`}>
        {x.save}
      </button>
      <Status>{msg}</Status>
    </form>
  );
}

const DAY = 86400000;
export const WEEK = ["일", "월", "화", "수", "목", "금", "토"];
export const ymd = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
export const md = (d: Date) => `${d.getMonth() + 1}월 ${d.getDate()}일`;
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** 달력 데모(기간 선택·데이트 피커)가 함께 쓰는 언어별 날짜 글자. 영어는 Dec 24 순서. */
export const CAL_TEXT = {
  ko: {
    week: WEEK,
    md,
    dayLabel: (d: Date) => `${md(d)} ${WEEK[d.getDay()]}요일`,
    month: (y: number, m: number) => `${y}년 ${m + 1}월`,
    prev: "이전 달",
    next: "다음 달",
  },
  en: {
    week: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    md: (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    dayLabel: (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
    month: (y: number, m: number) => new Date(y, m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    prev: "Previous month",
    next: "Next month",
  },
};
const RANGE_PICKER_TEXT = {
  ko: {
    checkIn: "체크인",
    checkOut: "체크아웃",
    pickIn: "체크인 날짜를 골라 주세요",
    pickOut: "체크아웃 날짜를 골라 주세요",
    range: (a: string, b: string, nights: number) => `${a} ~ ${b} · ${nights}박`,
    keys: "←/→ 하루, ↑/↓ 한 주, PageUp/PageDown 한 달, Enter로 고르기 (체험은 2026년 12월 24일에서 시작)",
  },
  en: {
    checkIn: "Check-in",
    checkOut: "Check-out",
    pickIn: "Choose a check-in date",
    pickOut: "Choose a check-out date",
    range: (a: string, b: string, nights: number) => `${a} – ${b} · ${nights} ${nights === 1 ? "night" : "nights"}`,
    keys: "←/→ one day, ↑/↓ one week, PageUp/PageDown one month, Enter to choose (the demo starts on Dec 24, 2026)",
  },
};

export function DateRangePicker({ locale = "ko" }: { locale?: Locale }) {
  const x = RANGE_PICKER_TEXT[locale];
  const c = CAL_TEXT[locale];
  const md = c.md;
  const id = useId();
  const [active, setActive] = useState(() => new Date(2026, 11, 24));
  const [start, setStart] = useState<Date | null>(null);
  const [end, setEnd] = useState<Date | null>(null);
  const grid = useRef<HTMLTableElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
  }, [active]);

  const y = active.getFullYear();
  const m = active.getMonth();
  const first = new Date(y, m, 1);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(first, i - first.getDay()));
  const weeks = Array.from({ length: cells[35].getMonth() === m ? 6 : 5 }, (_, w) => cells.slice(w * 7, w * 7 + 7));

  const go = (d: Date) => {
    moved.current = true;
    setActive(d);
  };
  const pick = (d: Date) => {
    if (!start || end || d < start) {
      setStart(d);
      setEnd(null);
    } else setEnd(d);
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, () => Date> = {
      ArrowLeft: () => addDays(active, -1),
      ArrowRight: () => addDays(active, 1),
      ArrowUp: () => addDays(active, -7),
      ArrowDown: () => addDays(active, 7),
      Home: () => addDays(active, -active.getDay()),
      End: () => addDays(active, 6 - active.getDay()),
      PageUp: () => new Date(y, m - 1, Math.min(active.getDate(), 28)),
      PageDown: () => new Date(y, m + 1, Math.min(active.getDate(), 28)),
    };
    if (map[e.key]) {
      e.preventDefault();
      go(map[e.key]());
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    }
  };
  const nights = start && end ? Math.round((end.getTime() - start.getTime()) / DAY) : 0;

  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <p className="rounded-xl border border-line p-2">
          <span className="block text-ink-muted">{x.checkIn}</span>
          <b>{start ? md(start) : "—"}</b>
        </p>
        <p className="rounded-xl border border-line p-2">
          <span className="block text-ink-muted">{x.checkOut}</span>
          <b>{end ? md(end) : "—"}</b>
        </p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" aria-label={c.prev} onClick={() => setActive(new Date(y, m - 1, 1))} className="size-9 rounded-lg hover:bg-plate">
          ‹
        </button>
        <h3 id={`${id}-m`} aria-live="polite" className="font-semibold">
          {c.month(y, m)}
        </h3>
        <button type="button" aria-label={c.next} onClick={() => setActive(new Date(y, m + 1, 1))} className="size-9 rounded-lg hover:bg-plate">
          ›
        </button>
      </div>
      <table ref={grid} role="grid" aria-labelledby={`${id}-m`} onKeyDown={onKey} className="mt-1 w-full table-fixed text-center text-sm">
        <thead>
          <tr>
            {c.week.map((w) => (
              <th key={w} scope="col" className="h-8 font-semibold text-ink-muted">
                {w}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wi) => (
            <tr key={wi}>
              {week.map((d) => {
                const out = d.getMonth() !== m;
                const isEdge = (start && ymd(d) === ymd(start)) || (end && ymd(d) === ymd(end));
                const between = start && end && d > start && d < end;
                return (
                  <td
                    key={ymd(d)}
                    role="gridcell"
                    tabIndex={ymd(d) === ymd(active) ? 0 : -1}
                    aria-selected={!!isEdge || !!between}
                    aria-label={c.dayLabel(d)}
                    onClick={() => {
                      setActive(d);
                      pick(d);
                    }}
                    className={`h-9 cursor-pointer ${out ? "text-ink-muted/50" : ""} ${between ? "bg-accent-soft text-accent" : ""}`}
                  >
                    <span className={`mx-auto grid size-8 place-items-center rounded-full ${isEdge ? "bg-accent font-bold text-accent-ink" : "hover:bg-plate"}`}>{d.getDate()}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <Status>
        {!start ? x.pickIn : !end ? x.pickOut : x.range(md(start), md(end), nights)}
      </Status>
      <p className="text-xs text-ink-muted">{x.keys}</p>
    </div>
  );
}

const MULTI_TEXT = {
  ko: {
    regions: ["서울", "경기", "인천", "부산", "대구", "광주", "대전", "제주"],
    label: "지역",
    some: (n: number) => `지역 ${n}곳`,
    all: "지역 전체",
    chosen: "고른 곳: ",
    hint: "↓로 열고 ↑/↓ 이동, Space로 넣고 빼기, Esc로 닫기",
  },
  en: {
    regions: ["Seoul", "Gyeonggi", "Incheon", "Busan", "Daegu", "Gwangju", "Daejeon", "Jeju"],
    label: "Region",
    some: (n: number) => `${n} ${n === 1 ? "region" : "regions"}`,
    all: "All regions",
    chosen: "Selected: ",
    hint: "↓ to open, ↑/↓ to move, Space to add or remove, Esc to close",
  },
};

export function MultiSelect({ locale = "ko" }: { locale?: Locale }) {
  const x = MULTI_TEXT[locale];
  const REGIONS = x.regions;
  const id = useId();
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open) list.current?.focus();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const toggle = (r: string) => setChosen((c) => (c.includes(r) ? c.filter((x) => x !== r) : REGIONS.filter((x) => c.includes(x) || x === r)));
  const onKey = (e: KeyboardEvent) => {
    const n = REGIONS.length;
    const to = { ArrowDown: Math.min(active + 1, n - 1), ArrowUp: Math.max(active - 1, 0), Home: 0, End: n - 1 }[e.key];
    if (to !== undefined) {
      e.preventDefault();
      setActive(to);
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle(REGIONS[active]);
    } else if (e.key === "Escape") {
      stop(e);
      setOpen(false);
      btn.current?.focus();
    } else if (e.key === "Tab") setOpen(false);
  };
  const summary = chosen.length ? x.some(chosen.length) : x.all;

  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      <div ref={box} className="mt-2">
        <button
          ref={btn}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-labelledby={`${id}-l ${id}-v`}
          onClick={() => setOpen(!open)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && !open) {
              e.preventDefault();
              setOpen(true);
            }
          }}
          className="flex h-11 w-full items-center justify-between rounded-xl border border-line bg-surface px-3 text-left font-semibold"
        >
          <span id={`${id}-v`}>{summary}</span>
          <span aria-hidden="true">▾</span>
        </button>
        {open && (
          <ul
            ref={list}
            id={`${id}-list`}
            role="listbox"
            aria-multiselectable="true"
            aria-labelledby={`${id}-l`}
            aria-activedescendant={`${id}-o${active}`}
            tabIndex={-1}
            onKeyDown={onKey}
            className="mt-1 max-h-60 overflow-auto rounded-xl border border-line bg-surface p-1 shadow-xl outline-none"
          >
            {REGIONS.map((r, i) => (
              <li
                key={r}
                id={`${id}-o${i}`}
                role="option"
                aria-selected={chosen.includes(r)}
                onClick={() => {
                  setActive(i);
                  toggle(r);
                }}
                className={`flex h-10 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm font-semibold ${i === active ? "bg-plate outline-2 outline-accent" : ""}`}
              >
                <span aria-hidden="true" className={`grid size-5 place-items-center rounded border ${chosen.includes(r) ? "border-accent bg-accent text-accent-ink" : "border-ink-muted"}`}>
                  {chosen.includes(r) ? "✓" : ""}
                </span>
                {r}
              </li>
            ))}
          </ul>
        )}
      </div>
      {chosen.length > 0 && <p className="mt-2 text-sm text-ink-muted">{x.chosen}{chosen.join(", ")}</p>}
      <p className="mt-2 text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}

const LISTBOX_TEXT = {
  ko: {
    langs: ["한국어", "English", "日本語", "中文", "Español", "Français", "Deutsch", "Tiếng Việt"],
    label: "표시 언어",
    current: "지금 언어: ",
    hint: "Tab 한 번에 목록으로, ↑/↓·Home/End, 영문 첫 글자로 건너뛰기",
  },
  en: {
    langs: ["English", "Korean", "Japanese", "Chinese", "Spanish", "French", "German", "Vietnamese"],
    label: "Display language",
    current: "Current language: ",
    hint: "One Tab into the list, ↑/↓ · Home/End, type a first letter to jump",
  },
};

export function Listbox({ locale = "ko" }: { locale?: Locale }) {
  const x = LISTBOX_TEXT[locale];
  const LANGS = x.langs;
  const id = useId();
  const [sel, setSel] = useState(0);
  const onKey = (e: KeyboardEvent) => {
    const n = LANGS.length;
    let to = { ArrowDown: Math.min(sel + 1, n - 1), ArrowUp: Math.max(sel - 1, 0), Home: 0, End: n - 1 }[e.key];
    // 글자를 치면 그 글자로 시작하는 다음 보기로
    if (to === undefined && e.key.length === 1 && /\S/.test(e.key)) {
      const k = e.key.toLowerCase();
      const order = [...LANGS.keys()].map((i) => (sel + 1 + i) % n);
      to = order.find((i) => LANGS[i].toLowerCase().startsWith(k));
    }
    if (to === undefined) return;
    e.preventDefault();
    setSel(to);
    document.getElementById(`${id}-o${to}`)?.scrollIntoView({ block: "nearest" });
  };
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      <ul
        role="listbox"
        aria-labelledby={`${id}-l`}
        aria-activedescendant={`${id}-o${sel}`}
        tabIndex={0}
        onKeyDown={onKey}
        className="mt-2 max-h-52 overflow-auto rounded-xl border border-line bg-surface p-1"
      >
        {LANGS.map((l, i) => (
          <li
            key={l}
            id={`${id}-o${i}`}
            role="option"
            aria-selected={i === sel}
            onClick={() => setSel(i)}
            className="flex h-10 cursor-pointer items-center justify-between rounded-lg px-3 text-sm font-semibold aria-selected:bg-accent-soft aria-selected:text-accent"
          >
            {l}
            {i === sel && <span aria-hidden="true">✓</span>}
          </li>
        ))}
      </ul>
      <Status>
        {x.current}
        {LANGS[sel]}
      </Status>
      <p className="text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}

const SORTABLE_TEXT = {
  ko: {
    todos: ["우유 사기", "보고서 마감", "운동 30분", "책 반납"],
    moved: (item: string, n: number) => `'${item}'을(를) ${n}번째로 옮겼어요`,
    label: "오늘 할 일 (위가 먼저)",
    move: (t: string, up: boolean) => `${t} ${up ? "위로" : "아래로"}`,
    hint: "⠿를 끌거나, 끌기 어려우면 ↑/↓ 버튼으로 옮겨요",
  },
  en: {
    todos: ["Buy milk", "Finish the report", "Work out 30 min", "Return the book"],
    moved: (item: string, n: number) => `Moved '${item}' to position ${n}`,
    label: "Today's to-dos (top comes first)",
    move: (t: string, up: boolean) => `Move ${t} ${up ? "up" : "down"}`,
    hint: "Drag ⠿, or if dragging is hard, use the ↑/↓ buttons",
  },
};

export function SortableList({ locale = "ko" }: { locale?: Locale }) {
  const x = SORTABLE_TEXT[locale];
  const id = useId();
  const [items, setItems] = useState(x.todos);
  const [msg, setMsg] = useState("");
  const [drag, setDrag] = useState<string | null>(null);
  const refs = useRef(new Map<string, HTMLButtonElement | null>());
  const refocus = useRef<string | null>(null);
  useEffect(() => {
    if (refocus.current) refs.current.get(refocus.current)?.focus();
    refocus.current = null;
  }, [items]);

  const move = (item: string, to: number, viaKey?: "up" | "down") => {
    const from = items.indexOf(item);
    if (to < 0 || to >= items.length || to === from) return;
    const next = items.filter((it) => it !== item);
    next.splice(to, 0, item);
    setItems(next);
    if (viaKey) refocus.current = `${item}-${viaKey}`; // 초점은 옮긴 항목의 같은 버튼을 따라간다
    setMsg(x.moved(item, to + 1));
  };
  const arrow = "grid size-9 place-items-center rounded-lg border border-line hover:bg-plate aria-disabled:opacity-40";

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      <ol aria-labelledby={`${id}-l`} className="mt-2 space-y-1.5">
        {items.map((t, i) => (
          <li
            key={t}
            draggable
            onDragStart={() => setDrag(t)}
            onDragEnd={() => setDrag(null)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => drag && move(drag, i)}
            className={`flex h-12 items-center gap-2 rounded-xl border border-line bg-surface pr-1.5 pl-2 ${drag === t ? "opacity-50 shadow-xl" : ""}`}
          >
            <span aria-hidden="true" className="cursor-grab px-1 text-lg text-ink-muted">
              ⠿
            </span>
            <span className="flex-1 text-sm font-semibold">
              {i + 1}. {t}
            </span>
            {(["up", "down"] as const).map((dir) => {
              const edge = dir === "up" ? i === 0 : i === items.length - 1;
              return (
                <button
                  key={dir}
                  ref={(el) => {
                    refs.current.set(`${t}-${dir}`, el);
                  }}
                  type="button"
                  aria-label={x.move(t, dir === "up")}
                  aria-disabled={edge || undefined}
                  onClick={() => !edge && move(t, dir === "up" ? i - 1 : i + 1, dir)}
                  className={arrow}
                >
                  <span aria-hidden="true">{dir === "up" ? "↑" : "↓"}</span>
                </button>
              );
            })}
          </li>
        ))}
      </ol>
      <Status>{msg || x.hint}</Status>
    </div>
  );
}

const FORMATS = [
  { cmd: "bold", text: "B", cls: "font-bold" },
  { cmd: "italic", text: "I", cls: "italic" },
  { cmd: "insertUnorderedList", text: "•", cls: "text-lg" },
] as const;

const RICH_TEXT = {
  ko: {
    labels: ["굵게", "기울임", "글머리 목록"],
    title: "공지 본문",
    toolbar: "글 서식",
    line1: (
      <>
        다음 주 <b>월요일</b>은 쉬어요.
      </>
    ),
    line2: "글을 골라 굵게·기울임을 눌러 보세요.",
    keys: "⌘B/Ctrl+B 굵게, ⌘I/Ctrl+I 기울임 · 툴바 안은 ←/→",
  },
  en: {
    labels: ["Bold", "Italic", "Bulleted list"],
    title: "Notice body",
    toolbar: "Formatting",
    line1: (
      <>
        We&apos;re closed next <b>Monday</b>.
      </>
    ),
    line2: "Select some text and press Bold or Italic.",
    keys: "⌘B/Ctrl+B bold, ⌘I/Ctrl+I italic · ←/→ inside the toolbar",
  },
};

export function RichTextEditor({ locale = "ko" }: { locale?: Locale }) {
  const x = RICH_TEXT[locale];
  const id = useId();
  const editor = useRef<HTMLDivElement>(null);
  const tools = useRef<(HTMLButtonElement | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [on, setOn] = useState<Record<string, boolean>>({});

  // 커서 위치의 서식을 버튼 눌림 상태로 따라간다
  useEffect(() => {
    const sync = () => {
      const sel = document.getSelection();
      if (!sel?.anchorNode || !editor.current?.contains(sel.anchorNode)) return;
      // shortcut: execCommand/queryCommandState는 폐기 예정이지만 모든 브라우저가 지원, 실제 제품은 편집기 라이브러리로
      setOn(Object.fromEntries(FORMATS.map((f) => [f.cmd, document.queryCommandState(f.cmd)])));
    };
    document.addEventListener("selectionchange", sync);
    return () => document.removeEventListener("selectionchange", sync);
  }, []);

  const apply = (cmd: string, i: number) => {
    editor.current?.focus(); // 쓰는 칸의 선택 영역을 되살린 뒤 서식을 적용
    document.execCommand(cmd);
    setOn((o) => ({ ...o, [cmd]: document.queryCommandState(cmd) }));
    tools.current[i]?.focus(); // 키보드로 눌렀으면 초점은 툴바에 남긴다
  };
  const onKey = (e: KeyboardEvent) => {
    const n = FORMATS.length;
    const to = { ArrowRight: (current + 1) % n, ArrowLeft: (current - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setCurrent(to);
    tools.current[to]?.focus();
  };

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.title}
      </p>
      <div className="mt-2 rounded-xl border border-line focus-within:border-accent">
        <div role="toolbar" aria-label={x.toolbar} aria-controls={`${id}-ed`} onKeyDown={onKey} className="flex gap-1 border-b border-line p-1">
          {FORMATS.map((f, i) => (
            <button
              key={f.cmd}
              ref={(el) => {
                tools.current[i] = el;
              }}
              type="button"
              aria-label={x.labels[i]}
              aria-pressed={!!on[f.cmd]}
              tabIndex={i === current ? 0 : -1}
              onFocus={() => setCurrent(i)}
              onMouseDown={(e) => e.preventDefault()} // 마우스로 눌러도 쓰는 칸의 선택이 풀리지 않게
              onClick={() => apply(f.cmd, i)}
              className={`grid size-9 place-items-center rounded-lg hover:bg-plate aria-pressed:bg-accent-soft aria-pressed:text-accent ${f.cls}`}
            >
              <span aria-hidden="true">{f.text}</span>
            </button>
          ))}
        </div>
        <div
          ref={editor}
          id={`${id}-ed`}
          role="textbox"
          aria-multiline="true"
          aria-labelledby={`${id}-l`}
          contentEditable
          suppressContentEditableWarning
          className="min-h-32 p-3 text-base leading-relaxed outline-none [&_ul]:list-disc [&_ul]:pl-5"
        >
          <p>{x.line1}</p>
          <p>{x.line2}</p>
        </div>
      </div>
      <p className="mt-2 text-xs text-ink-muted">{x.keys}</p>
    </div>
  );
}
