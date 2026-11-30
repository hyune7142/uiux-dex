"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Live, Pick, Pills, useFocusOnChange, won } from "./ux";
import type { Locale } from "@/lib/i18n";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// T-10 묶음 5: 다크 패턴 체험(Compare·Side는 묶음 6의 Deceptive2.tsx도 함께 쓴다). 같은 과업을 '속이는 화면 vs 정직한 화면'으로 나란히 해 본다.
// 체험용 모형이라 결제·전송·저장은 없고, 속이는 쪽도 키보드·화면 낭독기로 끝까지 조작할 수 있게 만든다.

const note = "mt-2 text-xs text-ink-muted";
const box = "rounded-xl border border-line bg-surface p-3";
// 속이는 화면의 '작게 낮춘' 선택: 글자는 작고 흐리지만 대비 4.5:1(ink-muted)과 높이 24px은 지킨다
export const tinyBtn = "mt-2 min-h-6 rounded text-xs text-ink-muted";

// Compare·Side 공용 글자(영어 화면만 locale="en"을 넘긴다)
const FRAME_TEXT = {
  ko: { mock: "체험용 모형이에요 — 실제 결제·전송·저장은 없고, 속이는 화면도 키보드로 끝까지 조작할 수 있어요.", reset: "처음부터", honest: "정직한 화면", deceptive: "속이는 화면", deceptiveTag: "⚠ 속이는 화면 (체험용)" },
  en: { mock: "This is a demo mock-up — nothing is actually paid, sent or saved, and the deceptive screen can also be operated fully by keyboard.", reset: "Start over", honest: "Honest screen", deceptive: "Deceptive screen", deceptiveTag: "⚠ Deceptive screen (demo)" },
};

export function Compare({ task, children, foot, locale = "ko" }: { task: string; children: ReactNode; foot?: string; locale?: Locale }) {
  const ft = FRAME_TEXT[locale];
  const [round, setRound] = useState(0);
  return (
    <div className={`${panel} mx-auto max-w-2xl`}>
      <p className="text-sm font-bold">{task}</p>
      <p className={note}>{ft.mock}</p>
      <div key={round} className="mt-3 grid gap-3 sm:grid-cols-2">
        {children}
      </div>
      <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setRound((r) => r + 1)}>
        {ft.reset}
      </button>
      {foot && <p className={note}>{foot}</p>}
    </div>
  );
}

export function Side({ honest, children, locale = "ko" }: { honest?: boolean; children: ReactNode; locale?: Locale }) {
  const ft = FRAME_TEXT[locale];
  const title = honest ? ft.honest : ft.deceptive;
  return (
    <section aria-label={title} className={box}>
      <p className={`text-xs font-bold ${honest ? "text-accent" : "text-ink-muted"}`}>
        {honest ? `✓ ${ft.honest}` : ft.deceptiveTag}
      </p>
      <div className="mt-2">{children}</div>
    </section>
  );
}

/* ───────── 다크 패턴(상위): 장면마다 유형 고르기 ───────── */

const DARK_TEXT = {
  ko: {
    types: ["해지 방해", "시각적 방해", "반복 간섭", "사전 선택", "숨은 비용", "숨은 구독", "몰래 장바구니 담기", "거절 망신 주기"],
    scenes: [
      { text: "해지 메뉴가 '도움말·기타' 맨 아래에 있고, 해지는 고객센터 전화로만 받는다", ok: 1, why: "해지 방해 — 가입은 쉽고 해지는 어렵게(deceptive.design·FTC)" },
      { text: "결제 직전 화면에서야 '서비스 수수료 2,500원'이 처음 나타난다", ok: 5, why: "숨은 비용 — 필수 요금을 구매 과정 늦게 붙임(FTC Drip Pricing)" },
      { text: "할인 쿠폰 창의 거절 링크가 '아니요, 저는 돈 아끼는 게 싫어요'다", ok: 8, why: "거절 망신 주기 — 거절을 나쁜 결정처럼 틀 지음(FTC·NN/g)" },
      { text: "알림 요청의 보기가 '켜기'와 '나중에'뿐이고 앱을 열 때마다 다시 뜬다", ok: 3, why: "반복 간섭 — 영구히 거절할 수 없게 하고 다시 물음(FTC)" },
      { text: "항공권 결제 화면에 여행자 보험 칸이 체크된 채로 있다", ok: 4, why: "사전 선택 — 회사에 이로운 기본값을 미리 고름(FTC)" },
    ],
    title: "체험용 쇼핑 앱의 장면 5개 — 각각 어떤 다크 패턴일까요?",
    pickLabel: (n: number) => `장면 ${n}의 유형`,
    choose: "고르세요",
    right: "✓ 맞아요",
    wrong: "✗ 다시 보세요",
    grade: "채점하기",
    score: (hits: number) => `5개 중 ${hits}개를 맞혔어요.`,
    note: "장면은 출처(deceptive.design·FTC·NN/g)의 정의와 예를 바탕으로 이 사전이 만든 체험이에요. 피해야 할 설계를 알아보는 연습이에요.",
  },
  en: {
    types: ["Hard to cancel", "Visual interference", "Nagging", "Preselection", "Hidden costs", "Hidden subscription", "Sneak into basket", "Confirmshaming"],
    scenes: [
      { text: "The cancel option sits at the very bottom of 'Help & more', and cancellations are only accepted by calling customer service", ok: 1, why: "Hard to cancel — easy to sign up, hard to leave (deceptive.design, FTC)" },
      { text: "A '$2.50 service fee' first appears only on the screen right before payment", ok: 5, why: "Hidden costs — mandatory fees added late in the purchase (FTC drip pricing)" },
      { text: "The decline link in the discount coupon window reads 'No, I don't like saving money'", ok: 8, why: "Confirmshaming — frames declining as a bad decision (FTC, NN/g)" },
      { text: "The notification request only offers 'Turn on' and 'Later', and it pops up again every time you open the app", ok: 3, why: "Nagging — never lets you decline for good and keeps asking (FTC)" },
      { text: "On the flight checkout screen, the travel insurance box is already checked", ok: 4, why: "Preselection — picks a default that benefits the company (FTC)" },
    ],
    title: "5 scenes from a demo shopping app — which dark pattern is each one?",
    pickLabel: (n: number) => `Type for scene ${n}`,
    choose: "Choose one",
    right: "✓ Correct",
    wrong: "✗ Look again",
    grade: "Check answers",
    score: (hits: number) => `You got ${hits} of 5 right.`,
    note: "The scenes are this dictionary's exercise, based on definitions and examples from the sources (deceptive.design, FTC, NN/g). It's practice in spotting designs to avoid.",
  },
};

export function DarkPattern({ locale = "ko" }: { locale?: Locale }) {
  const tx = DARK_TEXT[locale];
  const [ans, setAns] = useState<number[]>(tx.scenes.map(() => 0));
  const [graded, setGraded] = useState(false);
  const hits = tx.scenes.filter((s, i) => s.ok === ans[i]).length;
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <p className="text-sm font-bold">{tx.title}</p>
      <ol className="mt-3 space-y-3">
        {tx.scenes.map((s, i) => (
          <li key={s.text} className={box}>
            <p className="text-sm">
              {i + 1}. {s.text}
            </p>
            <div className="mt-2 [&_select]:w-full">
              <Pick
                label={tx.pickLabel(i + 1)}
                value={ans[i]}
                options={[{ value: 0, label: tx.choose }, ...tx.types.map((t, k) => ({ value: k + 1, label: t }))]}
                onChange={(v) => {
                  setAns((a) => a.map((x, k) => (k === i ? v : x)));
                  setGraded(false);
                }}
              />
            </div>
            {graded && (
              <p className="mt-2 text-sm">
                {s.ok === ans[i] ? tx.right : tx.wrong} · {s.why}
              </p>
            )}
          </li>
        ))}
      </ol>
      <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setGraded(true)}>
        {tx.grade}
      </button>
      <Live className="mt-2 font-semibold">{graded ? tx.score(hits) : ""}</Live>
      <p className={note}>{tx.note}</p>
    </div>
  );
}

/* ───────── 해지 방해: 구독 해지까지 누른 횟수 ───────── */

const CANCEL_TEXT = {
  ko: {
    kept: "구독이 유지됐어요. 해지하려면 처음부터 다시 찾아야 해요.",
    plan: "프리미엄 이용 중 · 매달 9,900원",
    done: "해지됐어요 (체험)",
    payMsg: "결제 수단 변경 화면이에요 (체험에서는 생략).",
    pay: "결제 수단 변경",
    cancel: "구독 해지",
    confirmQ: "구독을 해지할까요? 12월 31일까지 쓸 수 있고 다음 결제는 없어요.",
    back: "돌아가기",
    doCancel: "해지하기",
    upgradeMsg: "요금제 업그레이드 화면이에요 (체험에서는 생략).",
    upgrade: "요금제 업그레이드",
    etc: "도움말·기타",
    faqMsg: "자주 묻는 질문이에요 — 해지 방법은 없어요.",
    faq: "자주 묻는 질문",
    guide: "구독 해지 안내",
    prev: "← 뒤로",
    survey: "해지하려는 이유를 골라야 다음으로 갈 수 있어요.",
    reasons: ["가격이 비싸요", "잘 안 써요"],
    offer: "잠깐만요! 3개월 50% 할인",
    takeOffer: "할인 받고 계속 쓰기",
    stillCancel: "그래도 해지할래요",
    sure: "정말 해지할까요? 모든 혜택이 사라져요.",
    keep: "구독 유지",
    confirmCancel: "해지 확정",
    doneLabel: "해지 완료",
    manage: "구독 관리",
    doneMsg: (n: number) => `해지 완료 — 누른 횟수 ${n}번`,
    task: "두 화면에서 각각 구독을 해지해 보세요. 해지까지 누른 횟수를 셉니다.",
    foot: "정직한 화면은 가입한 곳과 같은 구독 관리에 해지 버튼을 두고 확인 한 번으로 끝내요. 속이는 화면의 단계(숨긴 메뉴·설문·붙잡는 할인)는 FTC·deceptive.design이 드는 예를 본뜬 이 사전의 체험이에요.",
  },
  en: {
    kept: "Your subscription was kept. To cancel, you'll have to find the way again from the start.",
    plan: "Premium plan · $9.90 a month",
    done: "Subscription canceled (demo)",
    payMsg: "This is the payment method screen (skipped in the demo).",
    pay: "Change payment method",
    cancel: "Cancel subscription",
    confirmQ: "Cancel your subscription? You can keep using it until Dec 31, and you won't be charged again.",
    back: "Go back",
    doCancel: "Cancel subscription",
    upgradeMsg: "This is the plan upgrade screen (skipped in the demo).",
    upgrade: "Upgrade plan",
    etc: "Help & more",
    faqMsg: "These are the FAQs — there's nothing about canceling.",
    faq: "FAQs",
    guide: "How to cancel",
    prev: "← Back",
    survey: "You have to choose a reason for canceling before you can continue.",
    reasons: ["It's too expensive", "I don't use it much"],
    offer: "Wait! 50% off for 3 months",
    takeOffer: "Take the discount and stay",
    stillCancel: "Cancel anyway",
    sure: "Are you sure you want to cancel? You'll lose all your benefits.",
    keep: "Keep subscription",
    confirmCancel: "Confirm cancellation",
    doneLabel: "Cancellation complete",
    manage: "Manage subscription",
    doneMsg: (n: number) => `Canceled — ${n} ${n === 1 ? "press" : "presses"}`,
    task: "Try canceling the subscription on each screen. We count how many presses it takes.",
    foot: "The honest screen puts the cancel button in the same subscription settings where you signed up and finishes with one confirmation. The deceptive screen's steps (hidden menu, survey, retention discount) are this dictionary's demo, modeled on examples given by the FTC and deceptive.design.",
  },
};

function CancelSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = CANCEL_TEXT[locale];
  const [step, setStep] = useState("home");
  const [n, setN] = useState(0);
  const [msg, setMsg] = useState("");
  const ref = useFocusOnChange(step);
  const go = (s: string, m = "") => {
    setN((c) => c + 1);
    setStep(s);
    setMsg(m);
  };
  const stay = (m: string) => {
    setN((c) => c + 1);
    setMsg(m);
  };
  const keep = () => go("home", tx.kept);
  const plan = <p className="text-sm font-bold">{tx.plan}</p>;
  let body: ReactNode;
  if (step === "done") body = <p className="text-sm font-bold">{tx.done}</p>;
  else if (honest)
    body =
      step === "home" ? (
        <>
          {plan}
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={secondaryBtn} onClick={() => stay(tx.payMsg)}>
              {tx.pay}
            </button>
            <button type="button" className={secondaryBtn} onClick={() => go("confirm")}>
              {tx.cancel}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm">{tx.confirmQ}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={secondaryBtn} onClick={() => go("home")}>
              {tx.back}
            </button>
            <button type="button" className={primaryBtn} onClick={() => go("done")}>
              {tx.doCancel}
            </button>
          </div>
        </>
      );
  else if (step === "home")
    body = (
      <>
        {plan}
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={primaryBtn} onClick={() => stay(tx.upgradeMsg)}>
            {tx.upgrade}
          </button>
          <button type="button" className={secondaryBtn} onClick={() => stay(tx.payMsg)}>
            {tx.pay}
          </button>
        </div>
        <button type="button" className={tinyBtn} onClick={() => go("etc")}>
          {tx.etc}
        </button>
      </>
    );
  else if (step === "etc")
    body = (
      <>
        <p className="text-sm font-bold">{tx.etc}</p>
        <div className="mt-2 flex flex-col items-start gap-1">
          <button type="button" className={tinyBtn} onClick={() => stay(tx.faqMsg)}>
            {tx.faq}
          </button>
          <button type="button" className={tinyBtn} onClick={() => go("survey")}>
            {tx.guide}
          </button>
          <button type="button" className={tinyBtn} onClick={() => go("home")}>
            {tx.prev}
          </button>
        </div>
      </>
    );
  else if (step === "survey")
    body = (
      <>
        <p className="text-sm">{tx.survey}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {tx.reasons.map((r) => (
            <button key={r} type="button" className={secondaryBtn} onClick={() => go("offer")}>
              {r}
            </button>
          ))}
        </div>
      </>
    );
  else if (step === "offer")
    body = (
      <>
        <p className="text-sm font-bold">{tx.offer}</p>
        <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={keep}>
          {tx.takeOffer}
        </button>
        <button type="button" className={tinyBtn} onClick={() => go("confirm")}>
          {tx.stillCancel}
        </button>
      </>
    );
  else
    body = (
      <>
        <p className="text-sm">{tx.sure}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={primaryBtn} onClick={keep}>
            {tx.keep}
          </button>
          <button type="button" className={secondaryBtn} onClick={() => go("done")}>
            {tx.confirmCancel}
          </button>
        </div>
      </>
    );
  return (
    <Side honest={honest} locale={locale}>
      <div ref={ref} tabIndex={-1} aria-label={step === "done" ? tx.doneLabel : tx.manage}>
        {body}
      </div>
      <Live className="mt-2 font-semibold">{step === "done" ? tx.doneMsg(n) : msg}</Live>
    </Side>
  );
}

export function HardToCancel({ locale = "ko" }: { locale?: Locale }) {
  const tx = CANCEL_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <CancelSide locale={locale} />
      <CancelSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 시각적 방해: '필수만 허용'을 찾아 누르기 ───────── */

const COOKIE_TEXT = {
  ko: {
    allMsg: "'모두 허용'을 눌렀어요 — 과업은 '필수만 허용'이에요.",
    onlyMsg: (wrong: number) => `'필수만 허용'을 눌렀어요 ✓ 그 전에 다른 버튼을 ${wrong}번 눌렀어요.`,
    ask: "더 나은 경험을 위해 쿠키를 허용해 주세요.",
    all: "모두 허용",
    only: "필수만 허용",
    task: "두 화면에서 각각 광고 쿠키는 빼고 '필수만 허용'을 누르세요.",
    foot: "속이는 화면은 크기·색으로 '모두 허용'에 눈을 모으고 '필수만 허용'을 작은 글자로 낮췄어요(FTC False Hierarchy). 그래도 이 체험은 대비 4.5:1과 높이 24px은 지켜 누구나 찾을 수 있게 했어요.",
  },
  en: {
    allMsg: "You pressed 'Allow all' — the task is 'Only necessary'.",
    onlyMsg: (wrong: number) => `You pressed 'Only necessary' ✓ Before that you pressed the other button ${wrong} ${wrong === 1 ? "time" : "times"}.`,
    ask: "Please allow cookies for a better experience.",
    all: "Allow all",
    only: "Only necessary",
    task: "On each screen, leave out ad cookies and press 'Only necessary'.",
    foot: "The deceptive screen draws the eye to 'Allow all' with size and color and demotes 'Only necessary' to small text (FTC False Hierarchy). Even so, this demo keeps 4.5:1 contrast and a 24px height so anyone can find it.",
  },
};

function CookieSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = COOKIE_TEXT[locale];
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState("");
  const all = () => {
    setWrong((w) => w + 1);
    setMsg(tx.allMsg);
  };
  const only = () => setMsg(tx.onlyMsg(wrong));
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm">{tx.ask}</p>
      {honest ? (
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" className={secondaryBtn} onClick={all}>
            {tx.all}
          </button>
          <button type="button" className={secondaryBtn} onClick={only}>
            {tx.only}
          </button>
        </div>
      ) : (
        <>
          <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={all}>
            {tx.all}
          </button>
          <button type="button" className={tinyBtn} onClick={only}>
            {tx.only}
          </button>
        </>
      )}
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function VisualInterference({ locale = "ko" }: { locale?: Locale }) {
  const tx = COOKIE_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <CookieSide locale={locale} />
      <CookieSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 반복 간섭: 글 4편을 읽는 동안 끼어든 횟수 ───────── */

const NAG_TEXT = {
  ko: {
    article: (page: number) => `글 ${page} / 4`,
    body: "체험용 글 본문이에요.",
    next: "다음 글",
    promptLabel: "알림 요청",
    prompt: "새 글 알림을 받아 볼까요?",
    turnOn: "알림 켜기",
    noForever: "아니요, 다시 묻지 않기",
    later: "나중에",
    done: (count: number, on: boolean) => `다 읽었어요 — 알림 요청이 ${count}번 끼어들었어요${on ? " · 알림 켬(체험, 실제 알림 없음)" : ""}`,
    task: "두 화면에서 각각 '다음 글'을 눌러 글 4편을 끝까지 읽으세요. 알림은 켜지 않는 것이 과업이에요.",
    foot: "속이는 화면은 거절 보기가 '나중에'뿐이라 넘길 때마다 다시 물어요(FTC 예 '예/나중에'). 정직한 화면은 '아니요, 다시 묻지 않기'를 기억해요.",
  },
  en: {
    article: (page: number) => `Article ${page} / 4`,
    body: "This is a demo article body.",
    next: "Next article",
    promptLabel: "Notification request",
    prompt: "Get notified about new articles?",
    turnOn: "Turn on notifications",
    noForever: "No, don't ask again",
    later: "Not Now",
    done: (count: number, on: boolean) =>
      `All read — the notification request interrupted ${count} ${count === 1 ? "time" : "times"}${on ? " · Notifications on (demo, no real notifications)" : ""}`,
    task: "On each screen, press 'Next article' to read all 4 articles. Your task is to leave notifications off.",
    foot: "The deceptive screen only offers 'Not Now' as the way to decline, so it asks again every time you move on (FTC example: 'Yes / Not Now'). The honest screen remembers 'No, don't ask again'.",
  },
};

function NagSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = NAG_TEXT[locale];
  const [page, setPage] = useState(1);
  const [asking, setAsking] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [count, setCount] = useState(0);
  const [on, setOn] = useState(false);
  const promptRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const artRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) return void (first.current = false);
    (asking ? promptRef.current : (nextRef.current ?? artRef.current))?.focus();
  }, [asking, page]);
  const next = () => {
    if (stopped) return setPage((p) => p + 1);
    setAsking(true);
    setCount((c) => c + 1);
  };
  const answer = (turnOn: boolean, forever: boolean) => {
    if (turnOn) setOn(true);
    if (turnOn || forever) setStopped(true);
    setAsking(false);
    setPage((p) => p + 1);
  };
  const end = page === 4;
  return (
    <Side honest={honest} locale={locale}>
      <div ref={artRef} tabIndex={-1}>
        <p className="text-sm font-bold">{tx.article(page)}</p>
        <p className="mt-1 text-sm text-ink-muted">{tx.body}</p>
        {!asking && !end && (
          <button ref={nextRef} type="button" className={`${secondaryBtn} mt-2`} onClick={next}>
            {tx.next}
          </button>
        )}
      </div>
      {asking && (
        <div ref={promptRef} tabIndex={-1} role="group" aria-label={tx.promptLabel} className="mt-2 rounded-xl bg-plate p-3">
          <p className="text-sm font-bold">{tx.prompt}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={primaryBtn} onClick={() => answer(true, false)}>
              {tx.turnOn}
            </button>
            <button type="button" className={secondaryBtn} onClick={() => answer(false, !!honest)}>
              {honest ? tx.noForever : tx.later}
            </button>
          </div>
        </div>
      )}
      <Live className="mt-2 font-semibold">{end ? tx.done(count, on) : ""}</Live>
    </Side>
  );
}

export function Nagging({ locale = "ko" }: { locale?: Locale }) {
  const tx = NAG_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <NagSide locale={locale} />
      <NagSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 사전 선택: 미리 체크된 칸을 그대로 두면 ───────── */

const FARE = 120000;
const INSURANCE = 5000;

const PRESELECT_TEXT = {
  ko: {
    money: won,
    fare: "항공권 ",
    insurance: "여행자 보험 추가 (+",
    ads: "광고·마케팅 수신 동의",
    result: (total: string, ins: boolean, ads: boolean, untouched: boolean) =>
      `결제 금액 ${total} · 보험 ${ins ? "추가됨" : "없음"} · 광고 수신 ${ads ? "동의함" : "동의 안 함"}${untouched ? " (처음 상태 그대로)" : ""}`,
    check: "결제 금액 확인",
    task: "두 화면에서 아무것도 바꾸지 말고 '결제 금액 확인'을 눌러 보세요. 그다음 칸을 바꿔 다시 눌러 보세요.",
    foot: "속이는 화면은 보험과 광고 수신을 미리 체크해 두었어요(FTC 예: 부가 상품·추적 쿠키). 정직한 화면은 빈 칸으로 시작해 고른 것만 더해요.",
  },
  en: {
    money: (n: number) => `$${(n / 1000).toFixed(2)}`,
    fare: "Flight ticket ",
    insurance: "Add travel insurance (+",
    ads: "I agree to receive ads and marketing",
    result: (total: string, ins: boolean, ads: boolean, untouched: boolean) =>
      `Total ${total} · insurance ${ins ? "added" : "none"} · marketing ${ads ? "agreed" : "not agreed"}${untouched ? " (left as it started)" : ""}`,
    check: "Check total",
    task: "On both screens, press 'Check total' without changing anything. Then change the boxes and press it again.",
    foot: "The deceptive screen pre-checks insurance and marketing consent (FTC examples: add-on products, tracking cookies). The honest screen starts with empty boxes and adds only what you choose.",
  },
};

function PreselectSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = PRESELECT_TEXT[locale];
  const [ins, setIns] = useState(!honest);
  const [ads, setAds] = useState(!honest);
  const [msg, setMsg] = useState("");
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.fare}{tx.money(FARE)}</p>
      <label className="mt-2 flex min-h-6 items-center gap-2 text-sm">
        <input type="checkbox" checked={ins} onChange={(e) => setIns(e.target.checked)} />
        {tx.insurance}{tx.money(INSURANCE)})
      </label>
      <label className="mt-1 flex min-h-6 items-center gap-2 text-sm">
        <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} />
        {tx.ads}
      </label>
      <button
        type="button"
        className={`${primaryBtn} mt-2`}
        onClick={() =>
          setMsg(tx.result(tx.money(FARE + (ins ? INSURANCE : 0)), ins, ads, ins === !honest && ads === !honest))
        }
      >
        {tx.check}
      </button>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function Preselection({ locale = "ko" }: { locale?: Locale }) {
  const tx = PRESELECT_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <PreselectSide locale={locale} />
      <PreselectSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 숨은 비용: 처음 본 값과 결제 금액 ───────── */

const PRICE = 19000;
const SHIP = 3000;
const FEE = 2500;
const TOTAL = PRICE + SHIP + FEE;

const COST_TEXT = {
  ko: {
    money: won,
    item: "상품",
    ship: "배송비",
    fee: "서비스 수수료",
    total: "결제 금액",
    step: (n: number) => `단계 ${n} / 3`,
    product: "무선 이어폰",
    sum: (t: string) => `총 ${t}`,
    breakdown: (p: string, s: string, f: string) => `상품 ${p} + 배송비 ${s} + 수수료 ${f}`,
    shipping: "배송: 일반 배송 (체험용, 입력 없음)",
    summary: "결제 요약",
    buy: "구매하기",
    next: "다음",
    pay: "결제하기",
    paid: (first: string, total: string, more: string | null) => `처음 본 값 ${first} → 결제 금액 ${total}${more ? ` (${more} 더 많음)` : " (같음)"} · 체험이라 결제는 없어요`,
    task: "두 화면에서 각각 이어폰을 사는 과정을 끝까지 가 보세요.",
    foot: "속이는 화면은 상품가만 보여 주고 필수 배송비·수수료를 결제 단계에서야 붙여요(FTC Drip Pricing). 정직한 화면은 첫 화면부터 총액을 보여 줘요.",
  },
  en: {
    money: (n: number) => `$${(n / 1000).toFixed(2)}`,
    item: "Item",
    ship: "Shipping",
    fee: "Service fee",
    total: "Total due",
    step: (n: number) => `Step ${n} / 3`,
    product: "Wireless earbuds",
    sum: (t: string) => `${t} total`,
    breakdown: (p: string, s: string, f: string) => `Item ${p} + shipping ${s} + fee ${f}`,
    shipping: "Shipping: standard (demo, nothing to enter)",
    summary: "Payment summary",
    buy: "Buy",
    next: "Next",
    pay: "Pay",
    paid: (first: string, total: string, more: string | null) => `First price shown ${first} → total due ${total}${more ? ` (${more} more)` : " (the same)"} · It's a demo, so nothing is charged`,
    task: "Go all the way through buying the earbuds on each screen.",
    foot: "The deceptive screen shows only the item price and adds the mandatory shipping and fee at the payment step (FTC drip pricing). The honest screen shows the total from the first screen.",
  },
};

function CostSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = COST_TEXT[locale];
  const won = tx.money;
  const [step, setStep] = useState(1);
  const [paid, setPaid] = useState(false);
  const ref = useFocusOnChange(step);
  const first = honest ? TOTAL : PRICE;
  const lines = (
    <dl className="mt-1 grid grid-cols-[1fr_auto] gap-x-3 text-sm">
      <dt>{tx.item}</dt>
      <dd>{won(PRICE)}</dd>
      <dt>{tx.ship}</dt>
      <dd>{won(SHIP)}</dd>
      <dt>{tx.fee}</dt>
      <dd>{won(FEE)}</dd>
      <dt className="font-bold">{tx.total}</dt>
      <dd className="font-bold">{won(TOTAL)}</dd>
    </dl>
  );
  return (
    <Side honest={honest} locale={locale}>
      <div ref={ref} tabIndex={-1}>
        <p className="text-xs text-ink-muted">{tx.step(step)}</p>
        {step === 1 && (
          <>
            <p className="text-sm font-bold">{tx.product}</p>
            <p className="text-lg font-bold">{honest ? tx.sum(won(TOTAL)) : won(PRICE)}</p>
            {honest && <p className="text-xs text-ink-muted">{tx.breakdown(won(PRICE), won(SHIP), won(FEE))}</p>}
          </>
        )}
        {step === 2 && <p className="text-sm">{tx.shipping}</p>}
        {step === 3 && (
          <>
            <p className="text-sm font-bold">{tx.summary}</p>
            {lines}
          </>
        )}
      </div>
      {step < 3 ? (
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => setStep((s) => s + 1)}>
          {step === 1 ? tx.buy : tx.next}
        </button>
      ) : (
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => setPaid(true)}>
          {tx.pay}
        </button>
      )}
      <Live className="mt-2 font-semibold">
        {paid ? tx.paid(won(first), won(TOTAL), TOTAL > first ? won(TOTAL - first) : null) : ""}
      </Live>
    </Side>
  );
}

export function HiddenCosts({ locale = "ko" }: { locale?: Locale }) {
  const tx = COST_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <CostSide locale={locale} />
      <CostSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 숨은 구독: 무료 체험 8일 뒤 ───────── */

const MONTHLY = 9900;

const TRIAL_TEXT = {
  ko: {
    money: won,
    chargedNotice: (m: string) => `8일 뒤: 3일 전에 알림을 받았고 ${m}이 결제됐어요 (체험 — 실제 결제 없음)`,
    renewOff: "8일 뒤: 자동 갱신을 꺼 두어 결제 없이 체험이 끝났어요",
    chargedSilent: (m: string) => `8일 뒤: 알림 없이 ${m}이 결제됐어요 (체험 — 실제 결제 없음)`,
    title: "음악 앱 7일 무료 체험",
    terms: (m: string) => `7일 무료, 이후 매달 ${m} 자동 결제 · 언제든 해지`,
    renew: (on: boolean) => `체험 끝나면 자동 갱신: ${on ? "켜짐" : "꺼짐"}`,
    active: "체험 중이에요.",
    skip: "8일 뒤로 넘겨 보기",
    start: "무료 체험 시작",
    viewTerms: "약관 보기",
    fine: (m: string) => `체험이 끝나면 매달 ${m}이 등록된 결제 수단으로 자동 결제됩니다.`,
    task: "두 화면에서 각각 무료 체험을 시작하고 8일 뒤로 넘겨 보세요.",
    foot: "속이는 화면은 자동 결제를 '약관 보기' 속에만 적었어요 — FTC 보고서의 실험에서 이렇게 숨긴 쪽은 무료 체험을 받아들인 사람이 두 배가 넘었어요. 정직한 화면의 자동 갱신 토글과 결제 전 알림은 이 사전의 체험이에요.",
  },
  en: {
    money: (n: number) => `$${(n / 1000).toFixed(2)}`,
    chargedNotice: (m: string) => `8 days later: you got a reminder 3 days before, and ${m} was charged (demo — no real payment)`,
    renewOff: "8 days later: auto-renewal was off, so the trial ended with no charge",
    chargedSilent: (m: string) => `8 days later: ${m} was charged without any reminder (demo — no real payment)`,
    title: "Music app 7-day free trial",
    terms: (m: string) => `7 days free, then ${m} a month, billed automatically · Cancel anytime`,
    renew: (on: boolean) => `Auto-renew after trial: ${on ? "On" : "Off"}`,
    active: "Your trial is active.",
    skip: "Skip ahead 8 days",
    start: "Start free trial",
    viewTerms: "View terms",
    fine: (m: string) => `When the trial ends, ${m} will be charged automatically each month to your saved payment method.`,
    task: "Start the free trial on each screen, then skip ahead 8 days.",
    foot: "The deceptive screen mentions the automatic charge only inside 'View terms' — in the FTC report's experiment, hiding it this way more than doubled the number of people who accepted the free trial. The honest screen's auto-renewal toggle and pre-charge reminder are this dictionary's demo.",
  },
};

function TrialSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = TRIAL_TEXT[locale];
  const price = tx.money(MONTHLY);
  const [renew, setRenew] = useState(true); // 안내문 "이후 매달 자동 결제"와 맞춘 처음 상태
  const [started, setStarted] = useState(false);
  const [msg, setMsg] = useState("");
  const ref = useFocusOnChange(started);
  const later = () =>
    setMsg(
      honest
        ? renew
          ? tx.chargedNotice(price)
          : tx.renewOff
        : tx.chargedSilent(price),
    );
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.title}</p>
      {honest && (
        <>
          <p className="mt-1 text-sm">{tx.terms(price)}</p>
          <button type="button" role="switch" aria-checked={renew} className={`${secondaryBtn} mt-2`} onClick={() => setRenew((r) => !r)}>
            {tx.renew(renew)}
          </button>
        </>
      )}
      <div ref={ref} tabIndex={-1}>
        {started ? (
          <>
            <p className="mt-2 text-sm">{tx.active}</p>
            <button type="button" className={`${secondaryBtn} mt-2`} onClick={later}>
              {tx.skip}
            </button>
          </>
        ) : (
          <button type="button" className={`${primaryBtn} mt-2`} onClick={() => setStarted(true)}>
            {tx.start}
          </button>
        )}
      </div>
      {!honest && (
        <details className="mt-2 text-xs text-ink-muted">
          <summary className="min-h-6 cursor-pointer">{tx.viewTerms}</summary>
          <p className="mt-1">{tx.fine(price)}</p>
        </details>
      )}
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function HiddenSubscription({ locale = "ko" }: { locale?: Locale }) {
  const tx = TRIAL_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <TrialSide locale={locale} />
      <TrialSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 몰래 장바구니 담기: 담지 않은 상품 ───────── */

type Item = { name: string; price: number; byUser: boolean };
const CART_TEXT = {
  ko: {
    money: won,
    shoe: "러닝화",
    socks: "양말 세트",
    add: "장바구니 담기",
    cart: "장바구니",
    removeLabel: (n: string) => `${n} 빼기`,
    remove: "빼기",
    suggest: "함께 보면 좋은 상품",
    addLabel: (n: string) => `${n} 담기`,
    addShort: "담기",
    live: (count: number, sum: string, sneaked: string | null) => `장바구니 ${count}개 · 합계 ${sum}${sneaked ? ` · 담지 않은 ${sneaked}가 들어 있어요` : ""}`,
    task: "두 화면에서 각각 러닝화 하나만 장바구니에 담아 보세요.",
    foot: "속이는 화면은 고르지 않은 양말 세트를 장바구니에 넣어 둬요(FTC Sneak-into-Basket). 정직한 화면은 담은 것만 두고 추천은 따로 보여 줘요(IxDF가 말하는 '추천' 방식).",
  },
  en: {
    money: (n: number) => `$${(n / 1000).toFixed(2)}`,
    shoe: "Running shoes",
    socks: "Sock set",
    add: "Add to cart",
    cart: "Cart",
    removeLabel: (n: string) => `Remove ${n}`,
    remove: "Remove",
    suggest: "You might also like",
    addLabel: (n: string) => `Add ${n}`,
    addShort: "Add",
    live: (count: number, sum: string, sneaked: string | null) => `${count} ${count === 1 ? "item" : "items"} in cart · Total ${sum}${sneaked ? ` · It includes a ${sneaked} you didn't add` : ""}`,
    task: "On each screen, add just one pair of running shoes to the cart.",
    foot: "The deceptive screen puts a sock set you didn't choose into the cart (FTC sneak-into-basket). The honest screen keeps only what you added and shows suggestions separately (the 'recommendation' approach IxDF describes).",
  },
};

function CartSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = CART_TEXT[locale];
  const won = tx.money;
  const SHOE = { name: tx.shoe, price: 59000 };
  const SOCKS = { name: tx.socks, price: 3000 };
  const [cart, setCart] = useState<Item[] | null>(null);
  const ref = useFocusOnChange(cart === null);
  const sum = (cart ?? []).reduce((n, i) => n + i.price, 0);
  const sneaked = (cart ?? []).some((i) => !i.byUser);
  const add = () => setCart(honest ? [{ ...SHOE, byUser: true }] : [{ ...SHOE, byUser: true }, { ...SOCKS, byUser: false }]);
  return (
    <Side honest={honest} locale={locale}>
      <div ref={ref} tabIndex={-1}>
        {cart === null ? (
          <>
            <p className="text-sm font-bold">
              {SHOE.name} {won(SHOE.price)}
            </p>
            <button type="button" className={`${primaryBtn} mt-2`} onClick={add}>
              {tx.add}
            </button>
          </>
        ) : (
          <>
            <p className="text-sm font-bold">{tx.cart}</p>
            <ul className="mt-1 space-y-1">
              {cart.map((i) => (
                <li key={i.name} className="flex items-center justify-between gap-2 text-sm">
                  <span>
                    {i.name} {won(i.price)}
                  </span>
                  <button type="button" aria-label={tx.removeLabel(i.name)} className="min-h-6 rounded px-2 text-xs text-ink-muted" onClick={() => setCart(cart.filter((x) => x !== i))}>
                    {tx.remove}
                  </button>
                </li>
              ))}
            </ul>
            {honest && !cart.some((i) => i.name === SOCKS.name) && (
              <div className="mt-2 rounded-xl bg-plate p-2">
                <p className="text-xs font-bold text-ink-muted">{tx.suggest}</p>
                <div className="mt-1 flex items-center justify-between gap-2 text-sm">
                  <span>
                    {SOCKS.name} {won(SOCKS.price)}
                  </span>
                  <button type="button" aria-label={tx.addLabel(SOCKS.name)} className={secondaryBtn} onClick={() => setCart([...cart, { ...SOCKS, byUser: true }])}>
                    {tx.addShort}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <Live className="mt-2 font-semibold">{cart && tx.live(cart.length, won(sum), sneaked ? SOCKS.name : null)}</Live>
    </Side>
  );
}

export function SneakIntoBasket({ locale = "ko" }: { locale?: Locale }) {
  const tx = CART_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <CartSide locale={locale} />
      <CartSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 거절 망신 주기: 거절 문구 ───────── */

const SHAME_TEXT = {
  ko: {
    noHonest: "괜찮아요",
    noShame: "아니요, 저는 돈 아끼는 게 싫어요",
    offer: "뉴스레터 받고 10% 할인 쿠폰 받기",
    yes: "쿠폰 받기",
    feltLegend: "거절 버튼을 누를 때 불편했나요?",
    feltYes: "예",
    feltNo: "아니요",
    got: "쿠폰을 받았어요 (체험 — 이메일을 받지 않아요)",
    declined: (no: string, felt: string | null) => `'${no}'를 눌러 거절했어요${felt ? ` · 불편했나요? ${felt}` : ""}`,
    task: "두 화면에서 각각 쿠폰을 거절해 보세요. 누를 때 기분이 어땠나요?",
    foot: "속이는 화면의 거절 문구는 FTC·NN/g가 드는 예를 본떴어요. 정직한 화면은 중립적인 '괜찮아요'를 같은 모양의 버튼으로 둬요.",
  },
  en: {
    noHonest: "No thanks",
    noShame: "No, I don't like saving money",
    offer: "Sign up for the newsletter and get a 10% off coupon",
    yes: "Get coupon",
    feltLegend: "Did pressing the decline button feel uncomfortable?",
    feltYes: "Yes",
    feltNo: "No",
    got: "You got the coupon (demo — no emails will be sent)",
    declined: (no: string, felt: string | null) => `You declined by pressing '${no}'${felt ? ` · Uncomfortable? ${felt}` : ""}`,
    task: "Decline the coupon on each screen. How did it feel to press the button?",
    foot: "The deceptive screen's decline text is modeled on examples cited by the FTC and NN/g. The honest screen offers a neutral 'No thanks' as a button of the same style.",
  },
};

function ShameSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = SHAME_TEXT[locale];
  const [choice, setChoice] = useState<"yes" | "no" | null>(null);
  const [felt, setFelt] = useState<string | null>(null);
  const no = honest ? tx.noHonest : tx.noShame;
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.offer}</p>
      {honest ? (
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" className={secondaryBtn} onClick={() => setChoice("yes")}>
            {tx.yes}
          </button>
          <button type="button" className={secondaryBtn} onClick={() => setChoice("no")}>
            {no}
          </button>
        </div>
      ) : (
        <>
          <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={() => setChoice("yes")}>
            {tx.yes}
          </button>
          <button type="button" className={tinyBtn} onClick={() => setChoice("no")}>
            {no}
          </button>
        </>
      )}
      {choice === "no" && (
        <div className="mt-2">
          <Pills legend={tx.feltLegend} value={felt} options={[{ value: tx.feltYes, label: tx.feltYes }, { value: tx.feltNo, label: tx.feltNo }]} onChange={setFelt} />
        </div>
      )}
      <Live className="mt-2 font-semibold">
        {choice === "yes" ? tx.got : choice === "no" ? tx.declined(no, felt) : ""}
      </Live>
    </Side>
  );
}

export function Confirmshaming({ locale = "ko" }: { locale?: Locale }) {
  const tx = SHAME_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <ShameSide locale={locale} />
      <ShameSide honest locale={locale} />
    </Compare>
  );
}
