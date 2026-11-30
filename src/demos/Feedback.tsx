"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 피드백 묶음(T-05 묶음 3)의 조작 UI. 실제 전송·업로드 없이 체험만 한다.

const field = "h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink focus:border-accent";
const labelCls = "block text-sm font-bold text-ink-muted";

const Status = ({ children }: { children: ReactNode }) => (
  <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
    {children}
  </p>
);

const INLINE_ERROR_TEXT = {
  ko: {
    empty: "이메일을 넣어 주세요",
    noAt: "이메일에 @를 넣어 주세요",
    noDomain: "@ 뒤에 주소를 넣어 주세요 (예: mail.com)",
    done: "가입 신청을 받았어요 (체험이라 보내지 않아요)",
    label: "이메일",
    hint: "로그인할 때 써요",
    errPrefix: "오류:",
    submit: "가입하기",
  },
  en: {
    empty: "Enter your email",
    noAt: "Include an @ in your email",
    noDomain: "Enter the part after @ (e.g. mail.com)",
    done: "Sign-up received (this is a demo, so nothing is sent)",
    label: "Email",
    hint: "You'll use it to sign in",
    errPrefix: "Error:",
    submit: "Sign up",
  },
};

const emailError = (v: string, x: (typeof INLINE_ERROR_TEXT)["ko"]) =>
  !v.trim() ? x.empty : !v.includes("@") ? x.noAt : !/@[^@\s]+\.[^@\s]+$/.test(v) ? x.noDomain : "";

/** 인라인 오류: 칸을 떠날 때 검사, 고쳐지면 입력 중 바로 지움. 라벨 아래·칸 위, aria-invalid + aria-describedby. 값은 지우지 않는다. */
export function InlineError({ locale = "ko" }: { locale?: Locale }) {
  const x = INLINE_ERROR_TEXT[locale];
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [v, setV] = useState("");
  const [err, setErr] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <form
      noValidate
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        const next = emailError(v, x);
        setErr(next);
        if (next) {
          setMsg("");
          input.current?.focus();
        } else setMsg(x.done);
      }}
      className={`${panel} mx-auto max-w-md`}
    >
      <label htmlFor={id} className={labelCls}>
        {x.label}
      </label>
      <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
        {x.hint}
      </p>
      {err && (
        <p id={`${id}-err`} className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ink">
          <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-ink text-xs text-surface">
            !
          </span>
          <span className="sr-only">{x.errPrefix}</span>
          {err}
        </p>
      )}
      <input
        ref={input}
        id={id}
        type="email"
        autoComplete="email"
        value={v}
        aria-invalid={err ? true : undefined}
        aria-describedby={err ? `${id}-err ${id}-hint` : `${id}-hint`}
        onChange={(e) => {
          setV(e.target.value);
          if (err) setErr(emailError(e.target.value, x)); // 이미 틀렸던 칸만 고치는 즉시 다시 본다
        }}
        onBlur={() => v && setErr(emailError(v, x))}
        className={`${field} mt-2 aria-invalid:border-2 aria-invalid:border-ink`}
      />
      <button type="submit" className={`${primaryBtn} mt-3`}>
        {x.submit}
      </button>
      <Status>{msg}</Status>
    </form>
  );
}

const R = 18;
const C = 2 * Math.PI * R;

const CIRCULAR_TEXT = {
  ko: {
    label: "사진 올리는 중",
    file: "여행 사진.jpg",
    measuring: "크기를 재는 중… (불확정)",
    uploaded: (p: number) => `${p}% 올림 (확정)`,
    again: "다시 올리기",
    upload: "올리기",
    done: "다 올렸어요",
    busy: "올리는 중",
  },
  en: {
    label: "Uploading photo",
    file: "trip-photo.jpg",
    measuring: "Measuring size… (indeterminate)",
    uploaded: (p: number) => `${p}% uploaded (determinate)`,
    again: "Upload again",
    upload: "Upload",
    done: "Upload complete",
    busy: "Uploading",
  },
};

/** 원형 진행 표시: 처음엔 비율을 몰라 도는 모양(aria-valuenow 없음), 알게 되면 고리가 0→100% 채워진다. */
export function CircularProgress({ locale = "ko" }: { locale?: Locale }) {
  const x = CIRCULAR_TEXT[locale];
  const [pct, setPct] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(
    () => () => {
      clearInterval(timer.current);
      clearTimeout(wait.current);
    },
    [],
  );
  const start = () => {
    setState("busy");
    setPct(null);
    clearTimeout(wait.current);
    clearInterval(timer.current);
    wait.current = setTimeout(() => {
      let p = 0;
      setPct(0);
      timer.current = setInterval(() => {
        p = Math.min(100, p + 8);
        setPct(p);
        if (p === 100) {
          clearInterval(timer.current);
          setState("done");
        }
      }, 150);
    }, 1000);
  };
  const busy = state === "busy";
  return (
    <div className={`${panel} mx-auto max-w-xs`}>
      <div className="flex items-center gap-4">
        <div className="relative size-20 shrink-0 rounded-xl bg-accent-soft">
          {state !== "idle" && (
            <div
              role="progressbar"
              aria-label={x.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={pct ?? undefined}
              className="absolute inset-0 grid place-items-center rounded-xl bg-surface/70"
            >
              <svg aria-hidden="true" viewBox="0 0 44 44" className={`size-14 -rotate-90 ${pct === null ? "animate-spin motion-reduce:animate-none" : ""}`}>
                <circle cx="22" cy="22" r={R} fill="none" stroke="currentColor" strokeWidth="4" className="text-line" />
                <circle
                  cx="22"
                  cy="22"
                  r={R}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={pct === null ? C * 0.75 : C * (1 - pct / 100)}
                  className="text-accent transition-[stroke-dashoffset] duration-150 motion-reduce:transition-none"
                />
              </svg>
              {pct !== null && <span className="absolute text-xs font-bold tabular-nums">{pct}%</span>}
            </div>
          )}
        </div>
        <div>
          <p className="font-semibold">{x.file}</p>
          <p className="text-sm text-ink-muted">{pct === null ? (busy ? x.measuring : "4.2MB") : x.uploaded(pct)}</p>
        </div>
      </div>
      <button type="button" className={`${secondaryBtn} mt-4`} onClick={start} disabled={busy}>
        {state === "done" ? x.again : x.upload}
      </button>
      <Status>{state === "done" ? x.done : busy ? x.busy : ""}</Status>
    </div>
  );
}

const DOTS = {
  정상: { shape: "rounded-full bg-[#1a7f37]", bad: "bg-[#1a7f37]" },
  "점검 중": { shape: "rounded-full bg-[linear-gradient(90deg,#b58100_50%,transparent_50%)] ring-2 ring-[#b58100] ring-inset", bad: "bg-[#b58100]" },
  장애: { shape: "[clip-path:polygon(50%_0,100%_100%,0_100%)] bg-[#d73a49]", bad: "bg-[#d73a49]" },
  꺼짐: { shape: "rounded-full ring-2 ring-ink-muted ring-inset", bad: "bg-ink-muted" },
} as const;
type State = keyof typeof DOTS;
const ORDER: State[] = ["정상", "점검 중", "장애", "꺼짐"];

const STATUS_DOT_TEXT = {
  ko: {
    names: ["결제 서버", "검색 서버", "메일 서버", "백업 서버"],
    states: { 정상: "정상", "점검 중": "점검 중", 장애: "장애", 꺼짐: "꺼짐" } as Record<State, string>,
    changed: (s: string) => `결제 서버가 '${s}'(으)로 바뀌었어요`,
    list: "서버 상태",
    labelW: "w-14",
    cycle: "결제 서버 상태 바꾸기",
    bad: "나쁜 예: 색 점만",
    badNote: "색만 남기니 '정상'과 '장애'를 구별하기 어려워요",
  },
  en: {
    names: ["Payment server", "Search server", "Mail server", "Backup server"],
    states: { 정상: "OK", "점검 중": "Maintenance", 장애: "Outage", 꺼짐: "Off" } as Record<State, string>,
    changed: (s: string) => `Payment server changed to '${s}'`,
    list: "Server status",
    labelW: "w-24",
    cycle: "Change payment server status",
    bad: "Bad example: color dots only",
    badNote: "With color alone, 'OK' and 'Outage' are hard to tell apart",
  },
};

/** 상태 표시점: 색 + 모양 + 글 이름. '색 점만' 나쁜 예와 비교. 바뀐 상태는 role="status"로 한 번 알린다. */
export function StatusDot({ locale = "ko" }: { locale?: Locale }) {
  const x = STATUS_DOT_TEXT[locale];
  const id = useId();
  const [servers, setServers] = useState<[string, State][]>([
    [x.names[0], "정상"],
    [x.names[1], "점검 중"],
    [x.names[2], "정상"],
    [x.names[3], "꺼짐"],
  ]);
  const [colorOnly, setColorOnly] = useState(false);
  const [msg, setMsg] = useState("");
  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(servers[0][1]) + 1) % ORDER.length];
    setServers([[x.names[0], next], ...servers.slice(1)]);
    setMsg(x.changed(x.states[next]));
  };
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <ul aria-label={x.list} className="divide-y divide-line rounded-xl border border-line bg-surface">
        {servers.map(([name, s]) => (
          <li key={name} className="flex h-11 items-center gap-3 px-3 text-sm">
            <span className="flex-1 font-semibold">{name}</span>
            <span aria-hidden="true" className={`size-3 shrink-0 ${colorOnly ? `rounded-full ${DOTS[s].bad}` : DOTS[s].shape}`} />
            <span className={colorOnly ? "sr-only" : `${x.labelW} text-ink-muted`}>{x.states[s]}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" className={`${secondaryBtn} h-9`} onClick={cycle}>
          {x.cycle}
        </button>
        <label htmlFor={id} className="flex items-center gap-2 text-sm">
          <input id={id} type="checkbox" checked={colorOnly} onChange={(e) => setColorOnly(e.target.checked)} className="size-4 accent-[var(--accent)]" />
          {x.bad}
        </label>
      </div>
      <Status>{msg || (colorOnly ? x.badNote : "")}</Status>
    </div>
  );
}

const CALLOUT_TEXT = {
  ko: {
    tones: { note: "참고", warn: "주의" },
    legend: "콜아웃 종류",
    title: "환불 신청",
    reason: "사유: 크기가 맞지 않아요 · 사진 2장",
    warnHead: "주의: 제출하면 고칠 수 없어요",
    noteHead: "참고: 사진이 있으면 더 빨라요",
    warnBody: "사유와 사진을 한 번 더 확인해 주세요.",
    noteBody: "평균 하루 안에 처리돼요.",
    done: "신청했어요 (체험)",
    submit: "제출",
  },
  en: {
    tones: { note: "Note", warn: "Warning" },
    legend: "Callout type",
    title: "Refund request",
    reason: "Reason: Wrong size · 2 photos",
    warnHead: "Warning: You can't edit this after submitting",
    noteHead: "Note: Photos speed things up",
    warnBody: "Please double-check your reason and photos.",
    noteBody: "Most requests are processed within a day.",
    done: "Request submitted (demo)",
    submit: "Submit",
  },
};

/** 콜아웃: 처음부터 본문 속에 있는 안내 상자(role="note"). 닫기·실시간 알림 없음. 참고·주의 두 가지 모양. */
export function Callout({ locale = "ko" }: { locale?: Locale }) {
  const x = CALLOUT_TEXT[locale];
  const id = useId();
  const [tone, setTone] = useState<"note" | "warn">("warn");
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset className="flex gap-4 text-sm">
        <legend className="sr-only">{x.legend}</legend>
        {(["note", "warn"] as const).map((t) => (
          <label key={t} className="flex items-center gap-1.5">
            <input type="radio" name={id} checked={tone === t} onChange={() => setTone(t)} className="size-4 accent-[var(--accent)]" />
            {x.tones[t]}
          </label>
        ))}
      </fieldset>
      <div className="mt-3 rounded-xl border border-line bg-surface p-4">
        <p className="font-bold">{x.title}</p>
        <p className="mt-1 text-sm text-ink-muted">{x.reason}</p>
        <div role="note" aria-label={x.tones[tone]} className={`mt-3 flex gap-2.5 rounded-lg border-l-4 p-3 text-sm ${tone === "warn" ? "border-ink bg-plate" : "border-accent bg-accent-soft"}`}>
          <span aria-hidden="true" className="font-bold">
            {tone === "warn" ? "⚠" : "ℹ"}
          </span>
          <div>
            <p className="font-bold">{tone === "warn" ? x.warnHead : x.noteHead}</p>
            <p className="mt-0.5 text-ink-muted">{tone === "warn" ? x.warnBody : x.noteBody}</p>
          </div>
        </div>
        <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setMsg(x.done)}>
          {x.submit}
        </button>
      </div>
      <Status>{msg}</Status>
    </div>
  );
}

type Note = { id: number; read: boolean };
const NOTES: Note[] = [
  { id: 1, read: false },
  { id: 2, read: false },
  { id: 3, read: false },
  { id: 4, read: true },
];

const NOTIFICATION_TEXT = {
  ko: {
    notes: [
      { text: "박두리님이 회의록에 댓글을 달았어요", time: "3분 전" },
      { text: "휴가 신청이 승인됐어요", time: "1시간 전" },
      { text: "주문한 의자가 출발했어요", time: "어제" },
      { text: "비밀번호를 바꿨어요", time: "3일 전" },
    ],
    bell: (n: number) => (n ? `알림, 안 읽음 ${n}개` : "알림"),
    title: "알림",
    allRead: "모두 읽음",
    allReadDone: "모두 읽음으로 바꿨어요",
    opened: (t: string) => `'${t}'(으)로 이동했어요 (체험)`,
    unread: " (안 읽음)",
  },
  en: {
    notes: [
      { text: "Jun Park commented on the meeting notes", time: "3 min ago" },
      { text: "Your time-off request was approved", time: "1 hour ago" },
      { text: "Your chair order has shipped", time: "Yesterday" },
      { text: "You changed your password", time: "3 days ago" },
    ],
    bell: (n: number) => (n ? `Notifications, ${n} unread` : "Notifications"),
    title: "Notifications",
    allRead: "Mark all as read",
    allReadDone: "Marked all as read",
    opened: (t: string) => `Opened '${t}' (demo)`,
    unread: " (unread)",
  },
};

/** 알림 센터: 종 버튼(이름에 안 읽은 수) → 겹침 판의 알림 목록. 누르면 읽음, '모두 읽음', Esc는 닫고 종으로 초점. */
export function NotificationCenter({ locale = "ko" }: { locale?: Locale }) {
  const t = NOTIFICATION_TEXT[locale];
  const id = useId();
  const [notes, setNotes] = useState(NOTES);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const bell = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLButtonElement>(null);
  const unread = notes.filter((n) => !n.read).length;
  useEffect(() => {
    if (open) first.current?.focus();
  }, [open]);
  const close = () => {
    setOpen(false);
    bell.current?.focus();
  };
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <div className="relative min-h-80 rounded-xl border border-line bg-surface">
        <div className="flex h-12 items-center justify-between border-b border-line px-3">
          <span aria-hidden="true" className="h-3 w-12 rounded bg-ink" />
          <button
            ref={bell}
            type="button"
            aria-label={t.bell(unread)}
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
            className="relative grid size-9 place-items-center rounded-lg text-lg hover:bg-plate"
          >
            <span aria-hidden="true">🔔</span>
            {unread > 0 && (
              <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-ink">
                {unread}
              </span>
            )}
          </button>
        </div>
        {open && (
          <div
            id={id}
            role="dialog"
            aria-labelledby={`${id}-t`}
            onKeyDown={(e: KeyboardEvent) => {
              if (e.key !== "Escape") return;
              e.preventDefault();
              e.stopPropagation();
              close();
            }}
            className="absolute top-12 right-2 left-2 z-10 rounded-xl border border-line bg-surface p-2 shadow-lg"
          >
            <div className="flex items-center justify-between px-2 py-1">
              <h4 id={`${id}-t`} className="font-bold">
                {t.title}
              </h4>
              <button
                ref={first}
                type="button"
                disabled={!unread}
                onClick={() => {
                  setNotes(notes.map((n) => ({ ...n, read: true })));
                  setMsg(t.allReadDone);
                }}
                className="rounded text-sm font-semibold text-accent disabled:text-ink-muted"
              >
                {t.allRead}
              </button>
            </div>
            <ul className="mt-1">
              {notes.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setNotes(notes.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
                      setMsg(t.opened(t.notes[n.id - 1].text));
                    }}
                    className="flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-plate"
                  >
                    <span aria-hidden="true" className={`mt-1.5 size-2 shrink-0 rounded-full ${n.read ? "" : "bg-accent"}`} />
                    <span className="flex-1">
                      <span className={n.read ? "text-ink-muted" : "font-bold"}>{t.notes[n.id - 1].text}</span>
                      {!n.read && <span className="sr-only">{t.unread}</span>}
                      <span className="block text-xs text-ink-muted">{t.notes[n.id - 1].time}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div aria-hidden="true" className="space-y-2 p-4">
          <div className="h-3 w-2/3 rounded bg-plate" />
          <div className="h-3 rounded bg-plate" />
        </div>
      </div>
      <Status>{msg}</Status>
    </div>
  );
}
