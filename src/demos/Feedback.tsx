"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 피드백 묶음(T-05 묶음 3)의 조작 UI. 실제 전송·업로드 없이 체험만 한다.

const field = "h-11 w-full rounded-xl border border-line bg-surface px-3 text-base text-ink focus:border-accent";
const labelCls = "block text-sm font-bold text-ink-muted";

const Status = ({ children }: { children: ReactNode }) => (
  <p role="status" className="mt-3 min-h-5 text-sm text-ink-muted">
    {children}
  </p>
);

const emailError = (v: string) =>
  !v.trim() ? "이메일을 넣어 주세요" : !v.includes("@") ? "이메일에 @를 넣어 주세요" : !/@[^@\s]+\.[^@\s]+$/.test(v) ? "@ 뒤에 주소를 넣어 주세요 (예: mail.com)" : "";

/** 인라인 오류: 칸을 떠날 때 검사, 고쳐지면 입력 중 바로 지움. 라벨 아래·칸 위, aria-invalid + aria-describedby. 값은 지우지 않는다. */
export function InlineError() {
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
        const next = emailError(v);
        setErr(next);
        if (next) {
          setMsg("");
          input.current?.focus();
        } else setMsg("가입 신청을 받았어요 (체험이라 보내지 않아요)");
      }}
      className={`${panel} mx-auto max-w-md`}
    >
      <label htmlFor={id} className={labelCls}>
        이메일
      </label>
      <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
        로그인할 때 써요
      </p>
      {err && (
        <p id={`${id}-err`} className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ink">
          <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-ink text-xs text-surface">
            !
          </span>
          <span className="sr-only">오류:</span>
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
          if (err) setErr(emailError(e.target.value)); // 이미 틀렸던 칸만 고치는 즉시 다시 본다
        }}
        onBlur={() => v && setErr(emailError(v))}
        className={`${field} mt-2 aria-invalid:border-2 aria-invalid:border-ink`}
      />
      <button type="submit" className={`${primaryBtn} mt-3`}>
        가입하기
      </button>
      <Status>{msg}</Status>
    </form>
  );
}

const R = 18;
const C = 2 * Math.PI * R;

/** 원형 진행 표시: 처음엔 비율을 몰라 도는 모양(aria-valuenow 없음), 알게 되면 고리가 0→100% 채워진다. */
export function CircularProgress() {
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
              aria-label="사진 올리는 중"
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
          <p className="font-semibold">여행 사진.jpg</p>
          <p className="text-sm text-ink-muted">{pct === null ? (busy ? "크기를 재는 중… (불확정)" : "4.2MB") : `${pct}% 올림 (확정)`}</p>
        </div>
      </div>
      <button type="button" className={`${secondaryBtn} mt-4`} onClick={start} disabled={busy}>
        {state === "done" ? "다시 올리기" : "올리기"}
      </button>
      <Status>{state === "done" ? "다 올렸어요" : busy ? "올리는 중" : ""}</Status>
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

/** 상태 표시점: 색 + 모양 + 글 이름. '색 점만' 나쁜 예와 비교. 바뀐 상태는 role="status"로 한 번 알린다. */
export function StatusDot() {
  const id = useId();
  const [servers, setServers] = useState<[string, State][]>([
    ["결제 서버", "정상"],
    ["검색 서버", "점검 중"],
    ["메일 서버", "정상"],
    ["백업 서버", "꺼짐"],
  ]);
  const [colorOnly, setColorOnly] = useState(false);
  const [msg, setMsg] = useState("");
  const cycle = () => {
    const next = ORDER[(ORDER.indexOf(servers[0][1]) + 1) % ORDER.length];
    setServers([["결제 서버", next], ...servers.slice(1)]);
    setMsg(`결제 서버가 '${next}'(으)로 바뀌었어요`);
  };
  return (
    <div className={`${panel} mx-auto max-w-sm`}>
      <ul aria-label="서버 상태" className="divide-y divide-line rounded-xl border border-line bg-surface">
        {servers.map(([name, s]) => (
          <li key={name} className="flex h-11 items-center gap-3 px-3 text-sm">
            <span className="flex-1 font-semibold">{name}</span>
            <span aria-hidden="true" className={`size-3 shrink-0 ${colorOnly ? `rounded-full ${DOTS[s].bad}` : DOTS[s].shape}`} />
            <span className={colorOnly ? "sr-only" : "w-14 text-ink-muted"}>{s}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button type="button" className={`${secondaryBtn} h-9`} onClick={cycle}>
          결제 서버 상태 바꾸기
        </button>
        <label htmlFor={id} className="flex items-center gap-2 text-sm">
          <input id={id} type="checkbox" checked={colorOnly} onChange={(e) => setColorOnly(e.target.checked)} className="size-4 accent-[var(--accent)]" />
          나쁜 예: 색 점만
        </label>
      </div>
      <Status>{msg || (colorOnly ? "색만 남기니 '정상'과 '장애'를 구별하기 어려워요" : "")}</Status>
    </div>
  );
}

/** 콜아웃: 처음부터 본문 속에 있는 안내 상자(role="note"). 닫기·실시간 알림 없음. 참고·주의 두 가지 모양. */
export function Callout() {
  const id = useId();
  const [tone, setTone] = useState<"참고" | "주의">("주의");
  const [msg, setMsg] = useState("");
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset className="flex gap-4 text-sm">
        <legend className="sr-only">콜아웃 종류</legend>
        {(["참고", "주의"] as const).map((t) => (
          <label key={t} className="flex items-center gap-1.5">
            <input type="radio" name={id} checked={tone === t} onChange={() => setTone(t)} className="size-4 accent-[var(--accent)]" />
            {t}
          </label>
        ))}
      </fieldset>
      <div className="mt-3 rounded-xl border border-line bg-surface p-4">
        <p className="font-bold">환불 신청</p>
        <p className="mt-1 text-sm text-ink-muted">사유: 크기가 맞지 않아요 · 사진 2장</p>
        <div role="note" aria-label={tone} className={`mt-3 flex gap-2.5 rounded-lg border-l-4 p-3 text-sm ${tone === "주의" ? "border-ink bg-plate" : "border-accent bg-accent-soft"}`}>
          <span aria-hidden="true" className="font-bold">
            {tone === "주의" ? "⚠" : "ℹ"}
          </span>
          <div>
            <p className="font-bold">{tone === "주의" ? "주의: 제출하면 고칠 수 없어요" : "참고: 사진이 있으면 더 빨라요"}</p>
            <p className="mt-0.5 text-ink-muted">{tone === "주의" ? "사유와 사진을 한 번 더 확인해 주세요." : "평균 하루 안에 처리돼요."}</p>
          </div>
        </div>
        <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setMsg("신청했어요 (체험)")}>
          제출
        </button>
      </div>
      <Status>{msg}</Status>
    </div>
  );
}

type Note = { id: number; text: string; time: string; read: boolean };
const NOTES: Note[] = [
  { id: 1, text: "박두리님이 회의록에 댓글을 달았어요", time: "3분 전", read: false },
  { id: 2, text: "휴가 신청이 승인됐어요", time: "1시간 전", read: false },
  { id: 3, text: "주문한 의자가 출발했어요", time: "어제", read: false },
  { id: 4, text: "비밀번호를 바꿨어요", time: "3일 전", read: true },
];

/** 알림 센터: 종 버튼(이름에 안 읽은 수) → 겹침 판의 알림 목록. 누르면 읽음, '모두 읽음', Esc는 닫고 종으로 초점. */
export function NotificationCenter() {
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
            aria-label={unread ? `알림, 안 읽음 ${unread}개` : "알림"}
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
                알림
              </h4>
              <button
                ref={first}
                type="button"
                disabled={!unread}
                onClick={() => {
                  setNotes(notes.map((n) => ({ ...n, read: true })));
                  setMsg("모두 읽음으로 바꿨어요");
                }}
                className="rounded text-sm font-semibold text-accent disabled:text-ink-muted"
              >
                모두 읽음
              </button>
            </div>
            <ul className="mt-1">
              {notes.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setNotes(notes.map((x) => (x.id === n.id ? { ...x, read: true } : x)));
                      setMsg(`'${n.text}'(으)로 이동했어요 (체험)`);
                    }}
                    className="flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-plate"
                  >
                    <span aria-hidden="true" className={`mt-1.5 size-2 shrink-0 rounded-full ${n.read ? "" : "bg-accent"}`} />
                    <span className="flex-1">
                      <span className={n.read ? "text-ink-muted" : "font-bold"}>{n.text}</span>
                      {!n.read && <span className="sr-only"> (안 읽음)</span>}
                      <span className="block text-xs text-ink-muted">{n.time}</span>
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
