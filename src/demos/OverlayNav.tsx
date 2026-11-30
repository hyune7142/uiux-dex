"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { Status, field, labelCls } from "./Inputs";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// 피드백·겹침·탐색 묶음(T-07 묶음 2)의 조작 UI. 실제 저장·이동·쿠키 없이 체험만 한다.

const linkCls = "font-semibold text-accent underline underline-offset-4";

/* ───────── 백드롭 ───────── */

const BACKDROP_TEXT = {
  ko: {
    clear: "막 색 없애기",
    open: "메모 삭제",
    title: "메모를 삭제할까요?",
    clearNote: "막 색을 없앴지만 뒤 화면은 여전히 누를 수 없어요.",
    layerNote: "뒤 화면을 덮은 반투명 막이 백드롭이에요.",
    howClose: "막을 누르거나 Esc로 닫혀요.",
    close: "닫기",
    closed: { layer: "막을 눌러 닫았어요", esc: "Esc로 닫았어요", button: "닫기 버튼으로 닫았어요" },
  },
  en: {
    clear: "Remove layer color",
    open: "Delete note",
    title: "Delete this note?",
    clearNote: "The layer color is gone, but the screen behind still can't be clicked.",
    layerNote: "The translucent layer covering the screen behind is the backdrop.",
    howClose: "Click the layer or press Esc to close.",
    close: "Close",
    closed: { layer: "Closed by clicking the layer", esc: "Closed with Esc", button: "Closed with the Close button" },
  },
};

/** 백드롭: showModal()의 ::backdrop. 막 색을 없애도 뒤 화면은 inert로 막힌다(MDN). 막 누르기·Esc로 닫는다. */
export function Backdrop({ locale = "ko" }: { locale?: Locale }) {
  const x = BACKDROP_TEXT[locale];
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const how = useRef<keyof typeof x.closed>("esc");
  const [clear, setClear] = useState(false);
  const [msg, setMsg] = useState("");
  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    // 창 안(여백 포함)을 누른 것과 막을 누른 것을 좌표로 가른다
    const r = e.currentTarget.getBoundingClientRect();
    if (e.target !== e.currentTarget || (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)) return;
    how.current = "layer";
    e.currentTarget.close();
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={clear} onChange={(e) => setClear(e.target.checked)} className="size-4 accent-[var(--accent)]" />
        {x.clear}
      </label>
      <button
        type="button"
        onClick={() => {
          setMsg("");
          how.current = "esc";
          dialog.current?.showModal();
        }}
        className={`${primaryBtn} mt-3`}
      >
        {x.open}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={`${id}-t`}
        onClick={onClick}
        onClose={() => setMsg(x.closed[how.current])}
        className={`m-auto w-[min(360px,calc(100%-32px))] rounded-[20px] bg-surface p-6 text-ink ${clear ? "backdrop:bg-transparent" : "backdrop:bg-black/45"}`}
      >
        <h4 id={`${id}-t`} className="text-lg font-bold">
          {x.title}
        </h4>
        <p className="mt-2 text-ink-muted">
          {clear ? x.clearNote : x.layerNote} {x.howClose}
        </p>
        <form method="dialog" className="mt-6 flex justify-end">
          <button onClick={() => (how.current = "button")} className={secondaryBtn}>
            {x.close}
          </button>
        </form>
      </dialog>
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 토글팁 ───────── */

const TOGGLETIP_TEXT = {
  ko: {
    label: "보안 코드",
    info: "보안 코드 설명",
    tip: "카드 뒷면 서명란 옆 숫자 3자리예요.",
    otherMsg: "다른 카드 안내를 열어요 (체험)",
    other: "다른 카드 안내",
    hint: "ⓘ를 눌러야 열려요. 다시 누르거나 바깥을 누르거나 Esc로 닫혀요.",
  },
  en: {
    label: "Security code",
    info: "About the security code",
    tip: "It's the 3 digits next to the signature strip on the back of your card.",
    otherMsg: "Opening help for other cards (demo)",
    other: "Help for other cards",
    hint: "Press ⓘ to open it. Press it again, click outside, or press Esc to close.",
  },
};

/** 토글팁: 눌러야 열리고 다시 누르기·바깥 누르기·Esc로 닫힌다(카본). 상자는 버튼 바로 뒤라 Tab이 안으로 이어진다. */
export function Toggletip({ locale = "ko" }: { locale?: Locale }) {
  const x = TOGGLETIP_TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault(); // 상세 창까지 닫히지 않게
      e.stopPropagation();
      setOpen(false);
      btn.current?.focus();
    };
    const onDown = (e: Event) => !wrap.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey, true);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      {/* 상자는 줄 왼쪽에 맞춰 좁은 화면에서도 넘치지 않게 */}
      <div ref={wrap} className="relative flex items-center gap-1">
        <label htmlFor={`${id}-cvc`} className={labelCls}>
          {x.label}
        </label>
        <button
          ref={btn}
          type="button"
          aria-label={x.info}
          aria-expanded={open}
          aria-controls={`${id}-tip`}
          onClick={() => setOpen(!open)}
          className="grid size-8 place-items-center rounded-full text-ink-muted hover:bg-plate"
        >
          <span aria-hidden="true">ⓘ</span>
        </button>
        <div id={`${id}-tip`} hidden={!open} className="absolute top-full left-0 z-10 mt-1 w-60 max-w-full rounded-xl border border-line bg-surface p-3 text-sm text-ink shadow-xl">
          <p>{x.tip}</p>
          <button type="button" onClick={() => setMsg(x.otherMsg)} className={`mt-2 text-sm ${linkCls}`}>
            {x.other}
          </button>
        </div>
      </div>
      <input id={`${id}-cvc`} inputMode="numeric" maxLength={4} className={`${field} mt-1 w-32`} />
      <Status>{msg}</Status>
      <p className="mt-16 text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}

/* ───────── 미터 ───────── */

const CAP = 64;
const LOW = 40;
const HIGH = 56;

const METER_TEXT = {
  ko: {
    full: "거의 찼어요",
    much: "많이 썼어요",
    plenty: "넉넉해요",
    label: "저장 공간",
    valuetext: (c: number, u: number) => `${c}GB 중 ${u}GB 사용`,
    usedLine: (c: number, u: number) => (
      <>
        {c}GB 중 {u}GB 사용
      </>
    ),
    video: "동영상 받기 +12GB",
    photos: "사진 정리 −6GB",
    note: (
      <>
        미터는 키 조작이 없어요 — 값은 앱이 바꿔요. {LOW}GB부터 &lsquo;많이&rsquo;, {HIGH}GB부터 &lsquo;거의 찼어요&rsquo;(low·high), 적을수록 좋아요(optimum).
      </>
    ),
  },
  en: {
    full: "Almost full",
    much: "Using a lot",
    plenty: "Plenty left",
    label: "Storage",
    valuetext: (c: number, u: number) => `${u} GB of ${c} GB used`,
    usedLine: (c: number, u: number) => (
      <>
        {u} GB of {c} GB used
      </>
    ),
    video: "Download video +12 GB",
    photos: "Clean up photos −6 GB",
    note: (
      <>
        A meter has no keyboard controls — the app changes the value. From {LOW} GB it&rsquo;s &lsquo;a lot&rsquo;, from {HIGH} GB &lsquo;almost full&rsquo; (low·high); lower is better (optimum).
      </>
    ),
  },
};

/** 미터: role="meter"(APG). 범위 안의 지금 값만 보이고 키 조작은 없다. 값은 앱 동작(버튼)이 바꾼다. */
export function Meter({ locale = "ko" }: { locale?: Locale }) {
  const x = METER_TEXT[locale];
  const id = useId();
  const [used, setUsed] = useState(18);
  const level = used >= HIGH ? x.full : used >= LOW ? x.much : x.plenty;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p id={`${id}-l`} className={labelCls}>
        {x.label}
      </p>
      <div
        role="meter"
        aria-labelledby={`${id}-l`}
        aria-valuemin={0}
        aria-valuemax={CAP}
        aria-valuenow={used}
        aria-valuetext={x.valuetext(CAP, used)}
        className="mt-2 h-3 overflow-hidden rounded-full bg-plate"
      >
        <div className={`h-full rounded-full ${used >= HIGH ? "bg-ink" : "bg-accent"}`} style={{ width: `${(used / CAP) * 100}%` }} />
      </div>
      <p className="mt-2 flex justify-between gap-2 text-sm">
        <span>{x.usedLine(CAP, used)}</span>
        <span data-level className="font-semibold text-ink-muted">
          {level}
        </span>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={used >= CAP} onClick={() => setUsed((u) => Math.min(CAP, u + 12))} className={`${secondaryBtn} disabled:opacity-50`}>
          {x.video}
        </button>
        <button type="button" disabled={used <= 0} onClick={() => setUsed((u) => Math.max(0, u - 6))} className={`${secondaryBtn} disabled:opacity-50`}>
          {x.photos}
        </button>
      </div>
      <p className="mt-2 text-xs text-ink-muted">{x.note}</p>
    </div>
  );
}

/* ───────── 오류 요약 ───────── */

type FieldError = { field: "name" | "email"; msg: string };

const ERROR_SUMMARY_TEXT = {
  ko: {
    nameEmpty: "이름을 넣어 주세요",
    emailEmpty: "이메일을 넣어 주세요",
    emailAt: "이메일에 @를 넣어 주세요",
    sent: "가입 신청을 보냈어요 (체험)",
    title: "문제가 있어요",
    name: "이름",
    email: "이메일",
    submit: "보내기",
  },
  en: {
    nameEmpty: "Enter your name",
    emailEmpty: "Enter your email address",
    emailAt: "Include an @ in the email address",
    sent: "Sign-up request sent (demo)",
    title: "There is a problem",
    name: "Name",
    email: "Email",
    submit: "Submit",
  },
};

/** 오류 요약: 보내면 틀린 곳을 위에 모으고 초점을 옮긴다(GOV.UK·NHS). 링크는 그 칸으로 초점을 옮긴다(이 사전의 체험). */
export function ErrorSummary({ locale = "ko" }: { locale?: Locale }) {
  const t = ERROR_SUMMARY_TEXT[locale];
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (errors.length) box.current?.focus();
  }, [errors]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const list: FieldError[] = [];
    if (!name.trim()) list.push({ field: "name", msg: t.nameEmpty });
    const emailMsg = !email.trim() ? t.emailEmpty : !email.includes("@") ? t.emailAt : "";
    if (emailMsg) list.push({ field: "email", msg: emailMsg });
    setErrors(list);
    setMsg(list.length ? "" : t.sent);
  };
  const errOf = (f: FieldError["field"]) => errors.find((x) => x.field === f)?.msg;
  const input = (f: FieldError["field"], label: string, value: string, set: (v: string) => void) => (
    <div className="mt-3">
      <label htmlFor={`${id}-${f}`} className={labelCls}>
        {label}
      </label>
      {errOf(f) && (
        <p id={`${id}-${f}-e`} className="mt-1 text-sm font-semibold text-ink">
          <span aria-hidden="true">⚠ </span>
          {errOf(f)}
        </p>
      )}
      <input
        id={`${id}-${f}`}
        value={value}
        onChange={(e) => set(e.target.value)}
        aria-invalid={!!errOf(f) || undefined}
        aria-describedby={errOf(f) ? `${id}-${f}-e` : undefined}
        className={`${field} mt-1 aria-invalid:border-2 aria-invalid:border-ink`}
      />
    </div>
  );

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      {errors.length > 0 && (
        <div
          ref={box}
          role="region"
          tabIndex={-1}
          aria-labelledby={`${id}-t`}
          className="mb-2 rounded-xl border-2 border-ink p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <h4 id={`${id}-t`} className="font-bold">
            {t.title}
          </h4>
          <ul className="mt-2 space-y-1 text-sm">
            {errors.map((x) => (
              <li key={x.field}>
                <a
                  href={`#${id}-${x.field}`}
                  onClick={(e) => {
                    e.preventDefault(); // 주소는 그대로 두고 칸으로 초점만
                    document.getElementById(`${id}-${x.field}`)?.focus();
                  }}
                  className={linkCls}
                >
                  {x.msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <form noValidate onSubmit={submit}>
        {input("name", t.name, name, setName)}
        {input("email", t.email, email, setEmail)}
        <button type="submit" className={`${primaryBtn} mt-4`}>
          {t.submit}
        </button>
      </form>
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 쿠키 동의 배너 ───────── */

type Consent = "ask" | "accepted" | "rejected" | "hidden";

const COOKIE_TEXT = {
  ko: {
    showAgain: "배너 다시 보기",
    title: "체험 서비스의 쿠키",
    body: "서비스가 동작하는 데 꼭 필요한 쿠키를 써요. 서비스를 고치는 데 쓸 방문 분석 쿠키도 쓰고 싶어요.",
    accept: "분석 쿠키 받기",
    reject: "분석 쿠키 거절",
    viewMsg: "쿠키 페이지로 가요 (체험이라 이동하지 않아요)",
    view: "쿠키 보기",
    accepted: "분석 쿠키를 받았어요",
    rejected: "분석 쿠키를 거절했어요",
    change: ". 언제든 쿠키 설정을 바꿀 수 있어요.",
    hide: "쿠키 메시지 숨기기",
    page: "여기부터 페이지 본문이에요 — 배너가 있어도 막히지 않아요. 실제 쿠키는 쓰지 않아요.",
  },
  en: {
    showAgain: "Show banner again",
    title: "Cookies on this demo service",
    body: "We use some essential cookies to make this service work. We'd also like to use analytics cookies so we can improve the service.",
    accept: "Accept analytics cookies",
    reject: "Reject analytics cookies",
    viewMsg: "Going to the cookies page (it's a demo, so nothing happens)",
    view: "View cookies",
    accepted: "You've accepted analytics cookies",
    rejected: "You've rejected analytics cookies",
    change: ". You can change your cookie settings at any time.",
    hide: "Hide cookie message",
    page: "Page content starts here — the banner doesn't block it. No real cookies are used.",
  },
};

/** 쿠키 동의 배너: GOV.UK 구성(받기·거절·쿠키 보기 → 확인 글 role=alert에 초점 → 숨기기). 실제 쿠키는 쓰지 않는다. */
export function CookieBanner({ locale = "ko" }: { locale?: Locale }) {
  const x = COOKIE_TEXT[locale];
  const [state, setState] = useState<Consent>("ask");
  const [msg, setMsg] = useState("");
  const target = useRef<HTMLElement | null>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) target.current?.focus();
    moved.current = false;
  }, [state]);
  const go = (s: Consent) => {
    moved.current = true;
    setMsg("");
    setState(s);
  };
  const focusMe = (el: HTMLElement | null) => {
    if (el) target.current = el;
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      {state === "hidden" ? (
        <button ref={focusMe} type="button" onClick={() => go("ask")} className={secondaryBtn}>
          {x.showAgain}
        </button>
      ) : (
        <div role="region" aria-label={x.title} className="rounded-xl bg-plate p-3">
          {state === "ask" ? (
            <>
              <h4 className="font-bold">{x.title}</h4>
              <p className="mt-1 text-sm">{x.body}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button ref={focusMe} type="button" onClick={() => go("accepted")} className={primaryBtn}>
                  {x.accept}
                </button>
                <button type="button" onClick={() => go("rejected")} className={primaryBtn}>
                  {x.reject}
                </button>
                <a
                  href="#cookies"
                  onClick={(e) => {
                    e.preventDefault(); // 체험이라 이동하지 않는다
                    setMsg(x.viewMsg);
                  }}
                  className={`text-sm ${linkCls.replace("text-accent", "text-ink")}`}
                >
                  {x.view}
                </a>
              </div>
            </>
          ) : (
            <>
              <p ref={focusMe} tabIndex={-1} role="alert" className="text-sm focus:outline-none">
                {state === "accepted" ? x.accepted : x.rejected}
                {x.change}
              </p>
              <button type="button" onClick={() => go("hidden")} className={`${secondaryBtn} mt-3`}>
                {x.hide}
              </button>
            </>
          )}
        </div>
      )}
      <p className="mt-3 text-sm text-ink-muted">{x.page}</p>
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 뒤로 가기 링크 ───────── */

const BACK_LINK_TEXT = {
  ko: {
    steps: ["받는 주소를 알려 주세요", "배송 방법을 골라 주세요", "결제할 준비가 됐어요"],
    ships: ["택배", "퀵", "직접 받기"],
    back: "뒤로",
    stepOf: (n: number) => `${n} / 3 단계`,
    addr: "도로명 주소",
    ship: "배송 방법",
    noAddr: "(주소 없음)",
    next: "다음",
  },
  en: {
    steps: ["Where should we deliver?", "Choose a delivery method", "Ready to pay"],
    ships: ["Standard", "Express", "Pickup"],
    back: "Back",
    stepOf: (n: number) => `Step ${n} of 3`,
    addr: "Street address",
    ship: "Delivery method",
    noAddr: "(No address)",
    next: "Next",
  },
};

/** 뒤로 가기 링크: 절차의 앞 쪽으로 가는 <a>, 넣었던 값은 그대로(GOV.UK). 돌아오면 그 쪽 제목에 초점(이 사전의 체험). */
export function BackLink({ locale = "ko" }: { locale?: Locale }) {
  const x = BACK_LINK_TEXT[locale];
  const id = useId();
  const [step, setStep] = useState(0);
  const [addr, setAddr] = useState("");
  const [ship, setShip] = useState(x.ships[0]);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = false;
  }, [step]);
  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div className="min-h-6">
        {step > 0 && (
          <a
            href={`#${id}-step-${step - 1}`}
            onClick={(e) => {
              e.preventDefault(); // 체험이라 주소는 바꾸지 않고 앞 쪽을 보인다
              go(step - 1);
            }}
            className="inline-flex items-center gap-1 text-sm font-semibold text-ink underline underline-offset-4"
          >
            <span aria-hidden="true">‹</span>{x.back}
          </a>
        )}
      </div>
      <div className="mt-3">
        <p className="text-xs text-ink-muted">{x.stepOf(step + 1)}</p>
        <h4 ref={heading} tabIndex={-1} className="text-lg font-bold focus:outline-none">
          {x.steps[step]}
        </h4>
        {step === 0 && (
          <div className="mt-2">
            <label htmlFor={`${id}-addr`} className={labelCls}>
              {x.addr}
            </label>
            <input id={`${id}-addr`} value={addr} onChange={(e) => setAddr(e.target.value)} className={`${field} mt-1`} />
          </div>
        )}
        {step === 1 && (
          <fieldset className="mt-2">
            <legend className="sr-only">{x.ship}</legend>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {x.ships.map((o) => (
                <label key={o} className="flex items-center gap-1.5 text-sm">
                  <input type="radio" name={`${id}-ship`} checked={ship === o} onChange={() => setShip(o)} className="size-4 accent-[var(--accent)]" />
                  {o}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {step === 2 && (
          <p data-summary className="mt-2 text-sm">
            {addr.trim() || x.noAddr} · {ship}
          </p>
        )}
        {step < 2 && (
          <button type="button" onClick={() => go(step + 1)} className={`${primaryBtn} mt-4`}>
            {x.next}
          </button>
        )}
      </div>
    </div>
  );
}

/* ───────── 언어 전환 ───────── */

// 언어 이름은 그 언어로 쓴다(GOV.UK). 영어판 첫 화면에 한글이 없도록 영어판 목록은 한국어 대신 스페인어를 둔다.
const LANGUAGE_TEXT = {
  ko: {
    langs: [
      { code: "ko", name: "한국어", title: "이용 안내", body: "이 서비스는 신청서를 온라인으로 받아요." },
      { code: "en", name: "English", title: "How to use", body: "This service takes applications online." },
      { code: "ja", name: "日本語", title: "ご利用案内", body: "このサービスでは申請をオンラインで受け付けます。" },
    ],
    nav: "언어",
    switched: (name: string) => `${name} 판으로 바꿨어요 (체험이라 주소는 그대로예요)`,
  },
  en: {
    langs: [
      { code: "en", name: "English", title: "How to use", body: "This service takes applications online." },
      { code: "es", name: "Español", title: "Cómo usar", body: "Este servicio recibe solicitudes en línea." },
      { code: "ja", name: "日本語", title: "ご利用案内", body: "このサービスでは申請をオンラインで受け付けます。" },
    ],
    nav: "Language",
    switched: (name: string) => `Switched to the ${name} version (it's a demo, so the address stays the same)`,
  },
};

/** 언어 전환: GOV.UK 언어 내비게이션 구성 — 지금 언어는 aria-current 글, 나머지는 hreflang 링크. */
export function LanguageSwitcher({ locale = "ko" }: { locale?: Locale }) {
  const x = LANGUAGE_TEXT[locale];
  const LANGS = x.langs;
  const [cur, setCur] = useState(LANGS[0].code);
  const [msg, setMsg] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  useEffect(() => {
    if (moved.current) heading.current?.focus();
    moved.current = false;
  }, [cur]);
  const page = LANGS.find((l) => l.code === cur)!;
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <nav aria-label={x.nav} className="flex justify-end">
        <ul className="flex flex-wrap gap-x-4 text-sm">
          {LANGS.map((l) => (
            <li key={l.code}>
              {l.code === cur ? (
                <span aria-current="true" lang={l.code} className="font-bold">
                  {l.name}
                </span>
              ) : (
                <a
                  href={`#lang-${l.code}`}
                  lang={l.code}
                  hrefLang={l.code}
                  rel="alternate"
                  onClick={(e) => {
                    e.preventDefault(); // 체험이라 다른 주소로 가지 않고 내용만 바꾼다
                    moved.current = true;
                    setCur(l.code);
                    setMsg(x.switched(l.name));
                  }}
                  className={linkCls}
                >
                  {l.name}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div lang={page.code} className="mt-3 rounded-xl bg-plate p-3">
        <h4 ref={heading} tabIndex={-1} className="font-bold focus:outline-none">
          {page.title}
        </h4>
        <p className="mt-1 text-sm">{page.body}</p>
      </div>
      <Status>{msg}</Status>
    </div>
  );
}

/* ───────── 디스클로저 ───────── */

const DISCLOSURE_TEXT = {
  ko: {
    label: "생년월일",
    value: "1990년 5월 12일",
    why: "생년월일을 왜 묻나요?",
    answer: "나이에 따라 받을 수 있는 지원이 달라서 확인해요. 생년월일은 이 신청에만 써요.",
    note: "펼치면 이 글이 아래로 밀려나요 — 위에 겹쳐 뜨지 않아요.",
  },
  en: {
    label: "Date of birth",
    value: "May 12, 1990",
    why: "Why do we ask for your date of birth?",
    answer: "The support you can get depends on your age, so we check it. Your date of birth is used only for this application.",
    note: "When it expands, this text gets pushed down — nothing floats on top.",
  },
};

/** 디스클로저: 버튼 하나 + 내용 하나, aria-expanded(APG). 그 자리 아래로 펼쳐 뒤 글을 민다. */
export function Disclosure({ locale = "ko" }: { locale?: Locale }) {
  const x = DISCLOSURE_TEXT[locale];
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <p className={labelCls}>{x.label}</p>
      <p className="mt-1 text-sm">{x.value}</p>
      <button type="button" aria-expanded={open} aria-controls={`${id}-p`} onClick={() => setOpen(!open)} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
        <span aria-hidden="true" className={`inline-block transition-transform motion-reduce:transition-none ${open ? "rotate-90" : ""}`}>
          ▸
        </span>
        <span className="underline underline-offset-4">{x.why}</span>
      </button>
      <div id={`${id}-p`} hidden={!open} className="mt-2 border-l-4 border-line pl-3 text-sm">
        {x.answer}
      </div>
      <p className="mt-3 text-sm text-ink-muted">{x.note}</p>
    </div>
  );
}

/* ───────── 분할 조절 막대 ───────── */

const SPLIT_MAX = 70;
const BODY_MIN = 96 + 12; // 본문 칸 최소 폭(min-w-24) + 막대 폭(w-3)
const SPLIT_STEP = 10;
const SPLITTER_TEXT = {
  ko: {
    mails: ["회의 일정 바뀌었어요", "견적서 보내 드려요", "이번 주 소식"],
    label: "메일 목록",
    body: "목요일 회의를 금요일 오후 2시로 옮겨요.",
    list: "목록 ",
    collapsed: " (접힘)",
    hint: "막대를 끌거나, Tab으로 막대에 가서 ←/→ 10%씩 · Enter 접기/되돌리기 · Home/End 끝까지",
  },
  en: {
    mails: ["Meeting time changed", "Here's the quote", "This week's news"],
    label: "Mail list",
    body: "We're moving Thursday's meeting to Friday at 2 PM.",
    list: "List ",
    collapsed: " (collapsed)",
    hint: "Drag the bar, or Tab to it and press ←/→ for 10% steps · Enter to collapse/restore · Home/End to the ends",
  },
};

/** 분할 조절 막대: APG window splitter — focusable separator, ←/→·Enter(접기/되돌리기)·Home/End, 끌기. F6은 없다. */
export function Splitter({ locale = "ko" }: { locale?: Locale }) {
  const x = SPLITTER_TEXT[locale];
  const id = useId();
  const [pct, setPct] = useState(40);
  const last = useRef(40);
  const box = useRef<HTMLDivElement>(null);
  // 좁은 화면에서는 본문 칸이 한 글자씩 끊기지 않게 최댓값을 10% 단위로 낮춘다(aria-valuemax도 같이)
  const [max, setMax] = useState(SPLIT_MAX);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const m = Math.min(SPLIT_MAX, Math.floor(((el.clientWidth - BODY_MIN) / el.clientWidth) * 10) * 10);
      setMax(m);
      setPct((p) => Math.min(p, m));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const set = (v: number) => {
    const next = Math.max(0, Math.min(max, Math.round(v)));
    if (next === 0 && pct > 0) last.current = pct; // Enter로 되돌릴 자리
    setPct(next);
  };
  const onKey = (e: ReactKeyboardEvent) => {
    const keys: Record<string, () => void> = {
      ArrowLeft: () => set(pct - SPLIT_STEP),
      ArrowRight: () => set(pct + SPLIT_STEP),
      Home: () => set(0),
      End: () => set(max),
      Enter: () => set(pct > 0 ? 0 : last.current),
    };
    if (!keys[e.key]) return;
    e.preventDefault();
    keys[e.key]();
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId) || !box.current) return;
    const r = box.current.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };
  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div ref={box} className="flex h-44 overflow-hidden rounded-xl border border-line">
        <section id={`${id}-list`} aria-label={x.label} hidden={pct === 0} style={{ width: `${pct}%` }} className="shrink-0 overflow-hidden bg-plate p-2 text-sm">
          <ul className="space-y-1">
            {x.mails.map((m) => (
              <li key={m} className="truncate">
                {m}
              </li>
            ))}
          </ul>
        </section>
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label={x.label}
          aria-controls={`${id}-list`}
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={max}
          onKeyDown={onKey}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={onMove}
          className="flex w-3 shrink-0 cursor-col-resize touch-none items-center justify-center border-x border-line bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
        >
          <span aria-hidden="true" className="h-8 w-1 rounded-full bg-ink-muted" />
        </div>
        <div data-split-body className="min-w-24 flex-1 p-2 text-sm">
          <p className="font-bold">{x.mails[0]}</p>
          <p className="mt-1 text-ink-muted">{x.body}</p>
        </div>
      </div>
      <p data-split className="mt-2 text-sm text-ink-muted">
        {x.list}
        {pct}%{pct === 0 ? x.collapsed : ""}
      </p>
      <p className="text-xs text-ink-muted">{x.hint}</p>
    </div>
  );
}
