"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Seg } from "./Layouts";
import { Controls, Select } from "./MotionMore";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// T-17 묶음 2 화면·구역·흐름 조작 UI. 모두 체험 영역 안의 모형이다 — 실제 전송·문자·메일은 없고(흉내), 그렇다고 밝힌다.
const input = "mt-1 block h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm aria-invalid:border-[var(--warn)]";
const label = "block text-sm font-semibold";
const linkBtn = "text-sm font-semibold text-accent underline underline-offset-2";
const err = "mt-1 text-sm font-semibold text-[var(--warn)]";

function Status({ msg }: { msg: string }) {
  return (
    <p role="status" className="mt-2 min-h-5 text-sm text-ink-muted">
      {msg}
    </p>
  );
}

function Check({ label: text, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-accent" />
      {text}
    </label>
  );
}

/* ───────── 채팅 화면 ───────── */

type Msg = { from: "me" | "other"; text: string };
const QUICK = ["배송 조회", "주문 취소", "상담원 연결"];

export function ChatScreen() {
  const [kind, setKind] = useState<"bot" | "person">("bot");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "other", text: "안녕하세요, 저는 상담 봇이에요. 배송·주문 취소를 도와드릴 수 있어요." }]);
  const [text, setText] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs]);
  const send = (t: string) => {
    if (!t.trim()) return;
    setMsgs((m) => [...m, { from: "me", text: t.trim() }]);
    setText("");
    // 흉내 답장
    timer.current = window.setTimeout(() => setMsgs((m) => [...m, { from: "other", text: kind === "bot" ? `'${t.trim()}'을(를) 도와드릴게요. (흉내 답장)` : "좋아요! (흉내 답장)" }]), 500);
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(text);
  };
  const name = kind === "bot" ? "상담 봇" : "민지";
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg
        legend="대화 상대"
        value={kind}
        onChange={(k) => {
          setKind(k);
          clearTimeout(timer.current);
          setMsgs(k === "bot" ? [{ from: "other", text: "안녕하세요, 저는 상담 봇이에요. 배송·주문 취소를 도와드릴 수 있어요." }] : [{ from: "other", text: "내일 몇 시에 만나요?" }]);
        }}
        options={[["bot", "챗봇"], ["person", "사람"]]}
      />
      <div role="group" aria-label="채팅 화면 모형" className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-sm font-bold">
          {name}
          {kind === "bot" && <span className="rounded bg-accent-soft px-1.5 text-xs font-bold text-accent">AI</span>}
        </div>
        <div ref={log} role="log" aria-label={`${name}와의 대화`} className="h-48 space-y-2 overflow-y-auto bg-plate p-3 text-sm">
          {msgs.map((m, i) => (
            <p key={i} className={`max-w-[80%] rounded-2xl px-3 py-2 [overflow-wrap:anywhere] ${m.from === "me" ? "ms-auto bg-accent text-accent-ink" : "bg-surface"}`}>
              <span className="sr-only">{m.from === "me" ? "나: " : `${name}: `}</span>
              {m.text}
            </p>
          ))}
        </div>
        {kind === "bot" && (
          <div className="flex flex-wrap gap-2 border-t border-line px-3 py-2">
            {QUICK.map((q) => (
              <button key={q} type="button" className="rounded-full border border-line px-3 py-1 text-xs font-semibold" onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={onSubmit} className="flex gap-2 border-t border-line p-2">
          <input aria-label="메시지" value={text} onChange={(e) => setText(e.target.value)} placeholder="메시지 입력" className="h-10 min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 text-sm" />
          <button type="submit" className={primaryBtn}>
            보내기
          </button>
        </form>
      </div>
      <p className="text-xs text-ink-muted">대화 기록은 role=&quot;log&quot;라 새 메시지를 화면 낭독기가 읽어 줘요. 답장은 흉내예요.</p>
    </div>
  );
}

/* ───────── 2단계 인증 화면 ───────── */

export function TwoFactorAuth() {
  const [method, setMethod] = useState<"sms" | "backup">("sms");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const errId = useId();
  const right = method === "sms" ? "123456" : "ABCD-1234";
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim().toUpperCase() === right) {
      setError("");
      setDone(true);
      setMsg("확인됐어요. 로그인했어요.");
    } else {
      setError(method === "sms" ? "보안 코드가 맞지 않아요. 문자로 받은 6자리를 넣어 주세요." : "백업 코드가 맞지 않아요.");
      setMsg("");
    }
  };
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <p className="text-xs text-ink-muted">흉내: 비밀번호는 이미 확인됐어요. 문자로 온 코드는 123456, 백업 코드는 ABCD-1234예요.</p>
      {done ? (
        <div className="space-y-2">
          <p className="font-bold">로그인 완료</p>
          <button
            type="button"
            className={secondaryBtn}
            onClick={() => {
              setDone(false);
              setCode("");
              setMsg("");
            }}
          >
            처음부터
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-3 rounded-xl border border-line bg-surface p-3">
          <h3 className="font-bold">{method === "sms" ? "보안 코드 입력" : "백업 코드 입력"}</h3>
          <p className="text-sm text-ink-muted">{method === "sms" ? "010-****-1234로 보안 코드를 문자로 보냈어요." : "계정을 만들 때 받아 둔 백업 코드를 넣어 주세요."}</p>
          <label className={label}>
            {method === "sms" ? "보안 코드" : "백업 코드"}
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoComplete={method === "sms" ? "one-time-code" : "off"}
              inputMode={method === "sms" ? "numeric" : "text"}
              aria-invalid={!!error}
              aria-describedby={error ? errId : undefined}
              className={`${input} max-w-40 tracking-widest`}
            />
          </label>
          {error && (
            <p id={errId} className={err}>
              {error}
            </p>
          )}
          <button type="submit" className={primaryBtn}>
            확인
          </button>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {method === "sms" && (
              <button type="button" className={linkBtn} onClick={() => setMsg("보안 코드를 다시 보냈어요. (흉내)")}>
                문자를 못 받았나요?
              </button>
            )}
            <button
              type="button"
              className={linkBtn}
              onClick={() => {
                setMethod(method === "sms" ? "backup" : "sms");
                setCode("");
                setError("");
                setMsg("");
              }}
            >
              {method === "sms" ? "다른 방법으로 확인" : "문자로 확인"}
            </button>
          </div>
        </form>
      )}
      <Status msg={msg} />
    </div>
  );
}

/* ───────── 비밀번호 재설정 흐름 ───────── */

const ACCOUNTS = ["me@example.com"];

export function PasswordReset() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [leak, setLeak] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState("");
  const [pw, setPw] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (step > 1) heading.current?.focus();
  }, [step]);
  const request = (e: FormEvent) => {
    e.preventDefault();
    const exists = ACCOUNTS.includes(email.trim().toLowerCase());
    if (leak && !exists) {
      setSent("그 메일로 가입한 계정이 없어요. ← 나쁜 예: 이 말로 어떤 메일이 가입했는지 알아낼 수 있어요(OWASP).");
      return;
    }
    setSent("");
    setStep(exists ? 2 : 4);
  };
  const titles = { 1: "비밀번호 찾기", 2: "메일을 보냈어요", 3: "새 비밀번호 정하기", 4: "메일을 보냈어요" };
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Check label="나쁜 예: 없는 계정이면 '없어요'라고 알려 주기" checked={leak} onChange={setLeak} />
      <p className="text-xs text-ink-muted">흉내: 가입한 계정은 me@example.com 하나예요. 실제 메일은 가지 않아요.</p>
      <div className="space-y-3 rounded-xl border border-line bg-surface p-3">
        <p className="text-xs font-semibold text-ink-muted">{step === 4 ? 2 : Math.min(step, 3)} / 3단계</p>
        <h3 ref={heading} tabIndex={-1} className="font-bold outline-none">
          {titles[step]}
        </h3>
        {step === 1 && (
          <form onSubmit={request} className="space-y-3">
            <label className={label}>
              가입한 이메일
              <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
            </label>
            <button type="submit" className={primaryBtn}>
              재설정 링크 받기
            </button>
            {sent && <p className={err}>{sent}</p>}
          </form>
        )}
        {(step === 2 || step === 4) && (
          <>
            <p className="text-sm">입력한 주소로 가입한 계정이 있으면 30분 동안 쓸 수 있는 재설정 링크를 보냈어요.</p>
            <p className="text-xs text-ink-muted">계정이 있든 없든 같은 말을 해요 — 계정이 있는지 알려 주지 않아요(OWASP).</p>
            {step === 2 ? (
              <button type="button" className={linkBtn} onClick={() => setStep(3)}>
                (메일함 흉내) 받은 링크 열기
              </button>
            ) : (
              <p className="text-xs text-ink-muted">(이 주소는 가입한 계정이 아니라 실제로는 메일이 가지 않아요 — 화면은 똑같아요.)</p>
            )}
            <button type="button" className={secondaryBtn} onClick={() => setStep(1)}>
              처음부터
            </button>
          </>
        )}
        {step === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pw.length >= 8) {
                setSent("비밀번호가 바뀌었어요. '비밀번호가 바뀌었어요' 알림 메일도 보냈어요(흉내) — 다른 사람이 시작했을 수도 있으니까요(GOV.UK).");
                setStep(1);
                setPw("");
              }
            }}
            className="space-y-3"
          >
            <label className={label}>
              새 비밀번호 (8자 이상)
              <input type="password" autoComplete="new-password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} className={input} />
            </label>
            <button type="submit" className={primaryBtn}>
              비밀번호 바꾸기
            </button>
          </form>
        )}
      </div>
      <Status msg={step === 1 && sent && !leak ? sent : ""} />
    </div>
  );
}

/* ───────── 연락처 구역 ───────── */

export function ContactSection() {
  const [only, setOnly] = useState(false);
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Check label="나쁜 예: 문의 양식만 두고 전화·메일 숨기기" checked={only} onChange={setOnly} />
      <section aria-labelledby="contact-h" className="space-y-3 rounded-xl border border-line bg-surface p-3 text-sm">
        <h3 id="contact-h" className="text-base font-bold">
          도움이 필요하신가요
        </h3>
        {only ? (
          <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
            <label className={label}>
              문의 내용
              <textarea className={`${input} h-20 py-2`} />
            </label>
            <button type="submit" className={primaryBtn}>
              보내기
            </button>
          </form>
        ) : (
          <>
            <div>
              <h4 className="font-semibold">전화</h4>
              <a href="tel:1588-0000" className={linkBtn}>
                1588-0000
              </a>
              <p className="text-ink-muted">평일 9시~18시 (주말·공휴일 쉼)</p>
            </div>
            <div>
              <h4 className="font-semibold">이메일</h4>
              <a href="mailto:help@example.com" className={linkBtn}>
                help@example.com
              </a>
              <p className="text-ink-muted">영업일 1일 안에 답해요</p>
            </div>
            <div>
              <h4 className="font-semibold">주소</h4>
              <address className="not-italic text-ink-muted">서울시 중구 예시로 1</address>
            </div>
          </>
        )}
      </section>
      <Status msg={only ? "양식만 있으면 언제 답이 오는지, 급할 때 어디로 걸지 몰라요 — NN/g는 전화·주소·메일을 숨기지 말라고 해요." : "전화·메일·주소와 운영 시간·답변 시간을 함께 보여 줘요(GOV.UK·NN/g)."} />
    </div>
  );
}

/* ───────── CTA 구역 ───────── */

const CTA_TEXT = {
  ko: {
    start: "무료로 시작하기",
    newsletter: "뉴스레터 구독",
    legend: "CTA 버튼",
    same: "히어로와 같게",
    diff: "다른 행동",
    region: "랜딩 페이지 모형",
    heroTitle: "팀 일정을 한곳에",
    hero: "↑ 히어로",
    sections: ["기능 소개", "고객 후기", "요금"],
    ctaTitle: "지금 바로 시작해 보세요",
    cta: "↑ CTA 구역",
    footer: "푸터",
    sameMsg: "끝에서 히어로와 같은 행동을 다시 권해요 — 주요 행동을 기억하게 한다(프라이머).",
    diffMsg: "끝 버튼이 맨 위와 다르면 무엇이 주요 행동인지 흐려져요(프라이머는 보통 히어로와 같은 행동).",
  },
  en: {
    start: "Start for free",
    newsletter: "Subscribe to newsletter",
    legend: "CTA button",
    same: "Same as hero",
    diff: "Different action",
    region: "Landing page mock-up",
    heroTitle: "Your team's schedule in one place",
    hero: "↑ Hero",
    sections: ["Features", "Testimonials", "Pricing"],
    ctaTitle: "Get started today",
    cta: "↑ CTA section",
    footer: "Footer",
    sameMsg: "The end repeats the hero's action — it keeps the primary action top of mind (Primer).",
    diffMsg: "When the closing button differs from the top one, the primary action gets blurry (Primer usually repeats the hero's action).",
  },
};

export function CtaSection({ locale = "ko" }: { locale?: Locale }) {
  const tx = CTA_TEXT[locale];
  const [same, setSame] = useState<"same" | "diff">("same");
  const label2 = same === "same" ? tx.start : tx.newsletter;
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg legend={tx.legend} value={same} onChange={setSame} options={[["same", tx.same], ["diff", tx.diff]]} />
      <div role="region" aria-label={tx.region} tabIndex={0} className="h-64 space-y-2 overflow-y-auto rounded-xl border border-line bg-plate p-2 text-sm">
        <div className="rounded-lg bg-surface p-3">
          <p className="font-bold">{tx.heroTitle}</p>
          <span className="mt-2 inline-block rounded-lg bg-accent px-3 py-1.5 text-xs font-bold text-accent-ink">{tx.start}</span>
          <p className="mt-1 text-xs text-ink-muted">{tx.hero}</p>
        </div>
        {tx.sections.map((t) => (
          <div key={t} className="h-16 rounded-lg bg-surface p-2 text-xs text-ink-muted">
            {t}
          </div>
        ))}
        <div data-cta className="rounded-lg bg-accent-soft p-3 text-center">
          <p className="font-bold">{tx.ctaTitle}</p>
          <span className="mt-2 inline-block rounded-lg bg-accent px-3 py-1.5 text-xs font-bold text-accent-ink">{label2}</span>
          <p className="mt-1 text-xs text-ink-muted">{tx.cta}</p>
        </div>
        <div className="rounded-lg bg-surface p-2 text-xs text-ink-muted">{tx.footer}</div>
      </div>
      <Status msg={same === "same" ? tx.sameMsg : tx.diffMsg} />
    </div>
  );
}

/* ───────── 로고 띠 ───────── */

// 일부러 크기가 들쭉날쭉한 '원본' 로고(흉내)
const LOGOS = Array.from({ length: 14 }, (_, i) => ({ name: `회사 ${String.fromCharCode(65 + i)}`, w: [40, 90, 60, 110, 50, 75][i % 6], h: [28, 14, 22, 12, 30, 18][i % 6] }));

const LOGO_TEXT = {
  ko: {
    company: (c: string) => `회사 ${c}`,
    inRange: "프라이머 권장 범위(4개 초과 12개 미만) 안이에요.",
    tooFew: "4개 이하는 프라이머 권장보다 적어요.",
    tooMany: "12개 이상은 프라이머 권장보다 많아요.",
    count: "로고 수",
    countOpt: (v: number) => `${v}개`,
    even: "비슷한 면적으로 크기 맞추기",
    heading: "1,200개 팀이 쓰고 있어요",
    uneven: " 크기가 들쭉날쭉하면 큰 로고만 눈에 띄어요.",
    status: (n: number, verdict: string, tail: string) => `${n}개 — ${verdict}${tail}`,
  },
  en: {
    company: (c: string) => `Company ${c}`,
    inRange: "Within Primer's recommended range (more than 4, fewer than 12).",
    tooFew: "4 or fewer is below Primer's recommendation.",
    tooMany: "12 or more is above Primer's recommendation.",
    count: "Number of logos",
    countOpt: (v: number) => `${v}`,
    even: "Match sizes to a similar area",
    heading: "Used by 1,200 teams",
    uneven: " With uneven sizes, only the big logos stand out.",
    status: (n: number, verdict: string, tail: string) => `${n} ${n === 1 ? "logo" : "logos"} — ${verdict}${tail}`,
  },
};

export function LogoWall({ locale = "ko" }: { locale?: Locale }) {
  const tx = LOGO_TEXT[locale];
  const [n, setN] = useState(8);
  const [even, setEven] = useState(true);
  const verdict = n > 4 && n < 12 ? tx.inRange : n <= 4 ? tx.tooFew : tx.tooMany;
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Controls>
        <Select label={tx.count} value={n} options={[3, 5, 8, 11, 14].map((v) => ({ value: v, label: tx.countOpt(v) }))} onChange={setN} />
      </Controls>
      <Check label={tx.even} checked={even} onChange={setEven} />
      <section aria-labelledby="logo-h" className="rounded-xl border border-line bg-surface p-3">
        <h3 id="logo-h" className="text-center text-sm font-semibold text-ink-muted">
          {tx.heading}
        </h3>
        <ul data-logos className="mt-3 flex flex-wrap items-center justify-center gap-3">
          {LOGOS.slice(0, n).map((l, i) => (
            <li key={l.name}>
              {/* 흉내 로고: 실제로는 <img alt="회사 이름"> */}
              <span role="img" aria-label={tx.company(String.fromCharCode(65 + i))} className="grid place-items-center rounded bg-ink-muted/60 text-[9px] font-black text-surface" style={even ? { width: 56, height: 22 } : { width: l.w, height: l.h }}>
                LOGO
              </span>
            </li>
          ))}
        </ul>
      </section>
      <Status msg={tx.status(n, verdict, even ? "" : tx.uneven)} />
    </div>
  );
}

/* ───────── 프로즈 ───────── */

export function Prose() {
  const [on, setOn] = useState(true);
  const [max, setMax] = useState("68ex");
  return (
    <div className={`${panel} mx-auto max-w-xl space-y-3`}>
      <Controls>
        <Check label="프로즈 서식 켜기" checked={on} onChange={setOn} />
        <Select label="max-width" value={max} options={[{ value: "68ex", label: "68ex (USWDS 75자)" }, { value: "none", label: "none" }]} onChange={setMax} />
      </Controls>
      <article data-prose={on || undefined} style={{ maxWidth: max }} className="rounded-xl border border-line bg-surface p-3 text-sm [&:not([data-prose])_*]:m-0 [&:not([data-prose])_*]:p-0 [&:not([data-prose])_*]:text-sm [&:not([data-prose])_*]:font-normal [&:not([data-prose])_*]:leading-snug [&:not([data-prose])_ul]:list-none [&[data-prose]_blockquote]:border-s-4 [&[data-prose]_blockquote]:border-line [&[data-prose]_blockquote]:ps-3 [&[data-prose]_blockquote]:text-ink-muted [&[data-prose]_h3]:mt-5 [&[data-prose]_h3]:mb-1 [&[data-prose]_h3]:text-base [&[data-prose]_h3]:font-bold [&[data-prose]_h4]:mt-4 [&[data-prose]_h4]:font-bold [&[data-prose]_li]:my-1 [&[data-prose]_p]:my-2 [&[data-prose]_p]:leading-relaxed [&[data-prose]_pre]:my-2 [&[data-prose]_pre]:rounded [&[data-prose]_pre]:bg-plate [&[data-prose]_pre]:p-2 [&[data-prose]_ul]:list-disc [&[data-prose]_ul]:ps-5">
        <h3>배송 기간 안내</h3>
        <p>주문한 상품은 보통 결제한 다음 날 출발해요. 지역과 상품에 따라 하루 이틀 더 걸릴 수 있어요. 출발하면 문자로 송장 번호를 보내 드려요.</p>
        <h4>더 걸리는 경우</h4>
        <ul>
          <li>제주·산간 지역</li>
          <li>주문 제작 상품</li>
        </ul>
        <blockquote>공휴일에는 택배사가 쉬어요.</blockquote>
        <pre>
          <code>송장 번호: 1234-5678</code>
        </pre>
      </article>
      <Status msg={on ? `제목·문단·목록·인용·코드에 서식이 한꺼번에 입혀졌어요 · 줄 폭 ${max}.` : "서식을 끄면 클래스 없는 기본 요소들이 구분 없이 붙어 보여요."} />
    </div>
  );
}

/* ───────── 폼 ───────── */

const FORM_TEXT = {
  ko: {
    nameErr: "이름을 입력해 주세요",
    emailErr: "이메일을 example@domain.com 꼴로 입력해 주세요",
    termsErr: "약관에 동의해 주세요",
    sent: "가입 신청을 보냈어요. (흉내)",
    optional: " (선택)",
    required: " (필수)",
    show: "표시",
    showOptional: "선택 칸만 표시",
    showRequired: "필수 칸만 표시",
    form: "회원가입",
    sumPre: () => "고칠 곳이 ",
    sumPost: () => "개 있어요",
    fields: { name: "이름", email: "이메일", phone: "전화번호" },
    terms: "약관",
    agree: "이용 약관에 동의해요",
    submit: "가입하기",
    noteOptional: "대부분 필수라 선택 칸에만 '(선택)'을 붙였어요(카본).",
    noteRequired: "대부분 선택일 때 쓰는 방식이에요 — 여기처럼 대부분 필수면 표시가 많아져요(카본).",
  },
  en: {
    nameErr: "Enter your name",
    emailErr: "Enter your email in the format example@domain.com",
    termsErr: "Agree to the terms",
    sent: "Sent your sign-up request. (simulated)",
    optional: " (optional)",
    required: " (required)",
    show: "Mark",
    showOptional: "Optional fields",
    showRequired: "Required fields",
    form: "Sign up",
    sumPre: (n: number) => (n === 1 ? "There is " : "There are "),
    sumPost: (n: number) => (n === 1 ? " problem to fix" : " problems to fix"),
    fields: { name: "Name", email: "Email", phone: "Phone number" },
    terms: "Terms",
    agree: "I agree to the terms of service",
    submit: "Sign up",
    noteOptional: "Most fields are required, so only the optional one is marked '(optional)' (Carbon).",
    noteRequired: "This is for forms where most fields are optional — when most are required, as here, you end up with lots of marks (Carbon).",
  },
};

export function Form({ locale = "ko" }: { locale?: Locale }) {
  const x = FORM_TEXT[locale];
  const [mark, setMark] = useState<"optional" | "required">("optional");
  const [errors, setErrors] = useState<{ id: string; msg: string }[]>([]);
  const [ok, setOk] = useState("");
  const summary = useRef<HTMLDivElement>(null);
  const id = useId();
  const f = (k: string) => `${id}-${k}`;
  const has = (k: string) => errors.find((e) => e.id === f(k));
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const list: { id: string; msg: string }[] = [];
    if (!String(d.get("name")).trim()) list.push({ id: f("name"), msg: x.nameErr });
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.get("email")))) list.push({ id: f("email"), msg: x.emailErr });
    if (!d.get("terms")) list.push({ id: f("terms"), msg: x.termsErr });
    setErrors(list);
    setOk(list.length ? "" : x.sent);
    if (list.length) requestAnimationFrame(() => summary.current?.focus());
  };
  const tag = (required: boolean) => (mark === "optional" ? (required ? "" : x.optional) : required ? x.required : "");
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Seg legend={x.show} value={mark} onChange={setMark} options={[["optional", x.showOptional], ["required", x.showRequired]]} />
      <form onSubmit={onSubmit} noValidate aria-label={x.form} className="space-y-3 rounded-xl border border-line bg-surface p-3">
        {errors.length > 0 && (
          <div ref={summary} tabIndex={-1} role="alert" className="rounded-lg border-2 border-[var(--warn)] p-2 text-sm">
            <p className="font-bold">
              {x.sumPre(errors.length)}
              {errors.length}
              {x.sumPost(errors.length)}
            </p>
            <ul className="list-disc ps-5">
              {errors.map((e) => (
                <li key={e.id}>
                  <a href={`#${e.id}`} className={linkBtn}>
                    {e.msg}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {(
          [
            ["name", x.fields.name, "text", "name", true],
            ["email", x.fields.email, "email", "email", true],
            ["phone", x.fields.phone, "tel", "tel", false],
          ] as const
        ).map(([k, l, type, ac, req]) => (
          <div key={k}>
            <label htmlFor={f(k)} className={label}>
              {l}
              {tag(req)}
            </label>
            <input id={f(k)} name={k} type={type} autoComplete={ac} aria-invalid={!!has(k)} aria-describedby={has(k) ? `${f(k)}-e` : undefined} className={input} />
            {has(k) && (
              <p id={`${f(k)}-e`} className={err}>
                {has(k)!.msg}
              </p>
            )}
          </div>
        ))}
        <fieldset>
          <legend className={label}>
            {x.terms}
            {tag(true)}
          </legend>
          <label className="mt-1 flex items-center gap-2 text-sm">
            <input id={f("terms")} name="terms" type="checkbox" aria-invalid={!!has("terms")} aria-describedby={has("terms") ? `${f("terms")}-e` : undefined} className="size-4 accent-accent" />
            {x.agree}
          </label>
          {has("terms") && (
            <p id={`${f("terms")}-e`} className={err}>
              {has("terms")!.msg}
            </p>
          )}
        </fieldset>
        <button type="submit" className={primaryBtn}>
          {x.submit}
        </button>
      </form>
      <Status msg={ok || (mark === "optional" ? x.noteOptional : x.noteRequired)} />
    </div>
  );
}

/* ───────── 아이콘 ───────── */

function Bell({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

export function Icon() {
  const [size, setSize] = useState(20);
  const [match, setMatch] = useState(true);
  const [only, setOnly] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const [name, setName] = useState("");
  useEffect(() => {
    const b = btn.current;
    // 접근 이름을 간단히 셈: aria-label이 있으면 그것, 없으면 보이는 글자
    if (b) setName(b.getAttribute("aria-label") ?? b.textContent?.trim() ?? "");
  }, [only]);
  return (
    <div className={`${panel} mx-auto max-w-md space-y-3`}>
      <Controls>
        <Select label="크기" value={size} options={[16, 20, 24, 32].map((v) => ({ value: v, label: `${v}px` }))} onChange={setSize} />
      </Controls>
      <Check label="옆 글자와 같은 색" checked={match} onChange={setMatch} />
      <Check label="글 없이 아이콘만" checked={only} onChange={setOnly} />
      <div className="grid place-items-center rounded-xl border border-line bg-surface p-6">
        <button ref={btn} type="button" aria-label={only ? "알림" : undefined} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-line px-3 text-base font-semibold">
          <span data-icon className={match ? "" : "text-accent"}>
            <Bell size={size} />
          </span>
          {!only && "알림"}
        </button>
      </div>
      <Status msg={`버튼 이름: '${name}' — ${only ? "글이 없어 aria-label로 이름을 줬어요." : "글이 이름이 되고 아이콘은 aria-hidden이에요."} 터치 영역 44px 이상(카본) · ${match ? "아이콘 색 = 글자 색(카본)" : "글자와 색이 달라 따로 놀아 보여요"}.`} />
    </div>
  );
}
