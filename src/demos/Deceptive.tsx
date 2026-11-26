"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Live, Pick, Pills, useFocusOnChange, won } from "./ux";
import { panel, primaryBtn, secondaryBtn } from "./ui";

// T-10 묶음 5: 다크 패턴 체험(Compare·Side는 묶음 6의 Deceptive2.tsx도 함께 쓴다). 같은 과업을 '속이는 화면 vs 정직한 화면'으로 나란히 해 본다.
// 체험용 모형이라 결제·전송·저장은 없고, 속이는 쪽도 키보드·화면 낭독기로 끝까지 조작할 수 있게 만든다.

const note = "mt-2 text-xs text-ink-muted";
const box = "rounded-xl border border-line bg-surface p-3";
// 속이는 화면의 '작게 낮춘' 선택: 글자는 작고 흐리지만 대비 4.5:1(ink-muted)과 높이 24px은 지킨다
export const tinyBtn = "mt-2 min-h-6 rounded text-xs text-ink-muted";

export function Compare({ task, children, foot }: { task: string; children: ReactNode; foot?: string }) {
  const [round, setRound] = useState(0);
  return (
    <div className={`${panel} mx-auto max-w-2xl`}>
      <p className="text-sm font-bold">{task}</p>
      <p className={note}>체험용 모형이에요 — 실제 결제·전송·저장은 없고, 속이는 화면도 키보드로 끝까지 조작할 수 있어요.</p>
      <div key={round} className="mt-3 grid gap-3 sm:grid-cols-2">
        {children}
      </div>
      <button type="button" className={`${secondaryBtn} mt-3`} onClick={() => setRound((r) => r + 1)}>
        처음부터
      </button>
      {foot && <p className={note}>{foot}</p>}
    </div>
  );
}

export function Side({ honest, children }: { honest?: boolean; children: ReactNode }) {
  const title = honest ? "정직한 화면" : "속이는 화면";
  return (
    <section aria-label={title} className={box}>
      <p className={`text-xs font-bold ${honest ? "text-accent" : "text-ink-muted"}`}>
        {honest ? "✓ 정직한 화면" : "⚠ 속이는 화면 (체험용)"}
      </p>
      <div className="mt-2">{children}</div>
    </section>
  );
}

/* ───────── 다크 패턴(상위): 장면마다 유형 고르기 ───────── */

const TYPES = ["해지 방해", "시각적 방해", "반복 간섭", "사전 선택", "숨은 비용", "숨은 구독", "몰래 장바구니 담기", "거절 망신 주기"];
const SCENES = [
  { text: "해지 메뉴가 '도움말·기타' 맨 아래에 있고, 해지는 고객센터 전화로만 받는다", ok: 1, why: "해지 방해 — 가입은 쉽고 해지는 어렵게(deceptive.design·FTC)" },
  { text: "결제 직전 화면에서야 '서비스 수수료 2,500원'이 처음 나타난다", ok: 5, why: "숨은 비용 — 필수 요금을 구매 과정 늦게 붙임(FTC Drip Pricing)" },
  { text: "할인 쿠폰 창의 거절 링크가 '아니요, 저는 돈 아끼는 게 싫어요'다", ok: 8, why: "거절 망신 주기 — 거절을 나쁜 결정처럼 틀 지음(FTC·NN/g)" },
  { text: "알림 요청의 보기가 '켜기'와 '나중에'뿐이고 앱을 열 때마다 다시 뜬다", ok: 3, why: "반복 간섭 — 영구히 거절할 수 없게 하고 다시 물음(FTC)" },
  { text: "항공권 결제 화면에 여행자 보험 칸이 체크된 채로 있다", ok: 4, why: "사전 선택 — 회사에 이로운 기본값을 미리 고름(FTC)" },
];

export function DarkPattern() {
  const [ans, setAns] = useState<number[]>(SCENES.map(() => 0));
  const [graded, setGraded] = useState(false);
  const hits = SCENES.filter((s, i) => s.ok === ans[i]).length;
  return (
    <div className={`${panel} mx-auto max-w-lg`}>
      <p className="text-sm font-bold">체험용 쇼핑 앱의 장면 5개 — 각각 어떤 다크 패턴일까요?</p>
      <ol className="mt-3 space-y-3">
        {SCENES.map((s, i) => (
          <li key={s.text} className={box}>
            <p className="text-sm">
              {i + 1}. {s.text}
            </p>
            <div className="mt-2 [&_select]:w-full">
              <Pick
                label={`장면 ${i + 1}의 유형`}
                value={ans[i]}
                options={[{ value: 0, label: "고르세요" }, ...TYPES.map((t, k) => ({ value: k + 1, label: t }))]}
                onChange={(v) => {
                  setAns((a) => a.map((x, k) => (k === i ? v : x)));
                  setGraded(false);
                }}
              />
            </div>
            {graded && (
              <p className="mt-2 text-sm">
                {s.ok === ans[i] ? "✓ 맞아요" : "✗ 다시 보세요"} · {s.why}
              </p>
            )}
          </li>
        ))}
      </ol>
      <button type="button" className={`${primaryBtn} mt-3`} onClick={() => setGraded(true)}>
        채점하기
      </button>
      <Live className="mt-2 font-semibold">{graded ? `5개 중 ${hits}개를 맞혔어요.` : ""}</Live>
      <p className={note}>장면은 출처(deceptive.design·FTC·NN/g)의 정의와 예를 바탕으로 이 사전이 만든 체험이에요. 피해야 할 설계를 알아보는 연습이에요.</p>
    </div>
  );
}

/* ───────── 해지 방해: 구독 해지까지 누른 횟수 ───────── */

function CancelSide({ honest }: { honest?: boolean }) {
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
  const keep = () => go("home", "구독이 유지됐어요. 해지하려면 처음부터 다시 찾아야 해요.");
  const plan = <p className="text-sm font-bold">프리미엄 이용 중 · 매달 9,900원</p>;
  let body: ReactNode;
  if (step === "done") body = <p className="text-sm font-bold">해지됐어요 (체험)</p>;
  else if (honest)
    body =
      step === "home" ? (
        <>
          {plan}
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={secondaryBtn} onClick={() => stay("결제 수단 변경 화면이에요 (체험에서는 생략).")}>
              결제 수단 변경
            </button>
            <button type="button" className={secondaryBtn} onClick={() => go("confirm")}>
              구독 해지
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-sm">구독을 해지할까요? 12월 31일까지 쓸 수 있고 다음 결제는 없어요.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={secondaryBtn} onClick={() => go("home")}>
              돌아가기
            </button>
            <button type="button" className={primaryBtn} onClick={() => go("done")}>
              해지하기
            </button>
          </div>
        </>
      );
  else if (step === "home")
    body = (
      <>
        {plan}
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={primaryBtn} onClick={() => stay("요금제 업그레이드 화면이에요 (체험에서는 생략).")}>
            요금제 업그레이드
          </button>
          <button type="button" className={secondaryBtn} onClick={() => stay("결제 수단 변경 화면이에요 (체험에서는 생략).")}>
            결제 수단 변경
          </button>
        </div>
        <button type="button" className={tinyBtn} onClick={() => go("etc")}>
          도움말·기타
        </button>
      </>
    );
  else if (step === "etc")
    body = (
      <>
        <p className="text-sm font-bold">도움말·기타</p>
        <div className="mt-2 flex flex-col items-start gap-1">
          <button type="button" className={tinyBtn} onClick={() => stay("자주 묻는 질문이에요 — 해지 방법은 없어요.")}>
            자주 묻는 질문
          </button>
          <button type="button" className={tinyBtn} onClick={() => go("survey")}>
            구독 해지 안내
          </button>
          <button type="button" className={tinyBtn} onClick={() => go("home")}>
            ← 뒤로
          </button>
        </div>
      </>
    );
  else if (step === "survey")
    body = (
      <>
        <p className="text-sm">해지하려는 이유를 골라야 다음으로 갈 수 있어요.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {["가격이 비싸요", "잘 안 써요"].map((r) => (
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
        <p className="text-sm font-bold">잠깐만요! 3개월 50% 할인</p>
        <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={keep}>
          할인 받고 계속 쓰기
        </button>
        <button type="button" className={tinyBtn} onClick={() => go("confirm")}>
          그래도 해지할래요
        </button>
      </>
    );
  else
    body = (
      <>
        <p className="text-sm">정말 해지할까요? 모든 혜택이 사라져요.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={primaryBtn} onClick={keep}>
            구독 유지
          </button>
          <button type="button" className={secondaryBtn} onClick={() => go("done")}>
            해지 확정
          </button>
        </div>
      </>
    );
  return (
    <Side honest={honest}>
      <div ref={ref} tabIndex={-1} aria-label={step === "done" ? "해지 완료" : "구독 관리"}>
        {body}
      </div>
      <Live className="mt-2 font-semibold">{step === "done" ? `해지 완료 — 누른 횟수 ${n}번` : msg}</Live>
    </Side>
  );
}

export function HardToCancel() {
  return (
    <Compare task="두 화면에서 각각 구독을 해지해 보세요. 해지까지 누른 횟수를 셉니다." foot="정직한 화면은 가입한 곳과 같은 구독 관리에 해지 버튼을 두고 확인 한 번으로 끝내요. 속이는 화면의 단계(숨긴 메뉴·설문·붙잡는 할인)는 FTC·deceptive.design이 드는 예를 본뜬 이 사전의 체험이에요.">
      <CancelSide />
      <CancelSide honest />
    </Compare>
  );
}

/* ───────── 시각적 방해: '필수만 허용'을 찾아 누르기 ───────── */

function CookieSide({ honest }: { honest?: boolean }) {
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState("");
  const all = () => {
    setWrong((w) => w + 1);
    setMsg("'모두 허용'을 눌렀어요 — 과업은 '필수만 허용'이에요.");
  };
  const only = () => setMsg(`'필수만 허용'을 눌렀어요 ✓ 그 전에 다른 버튼을 ${wrong}번 눌렀어요.`);
  return (
    <Side honest={honest}>
      <p className="text-sm">더 나은 경험을 위해 쿠키를 허용해 주세요.</p>
      {honest ? (
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" className={secondaryBtn} onClick={all}>
            모두 허용
          </button>
          <button type="button" className={secondaryBtn} onClick={only}>
            필수만 허용
          </button>
        </div>
      ) : (
        <>
          <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={all}>
            모두 허용
          </button>
          <button type="button" className={tinyBtn} onClick={only}>
            필수만 허용
          </button>
        </>
      )}
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function VisualInterference() {
  return (
    <Compare task="두 화면에서 각각 광고 쿠키는 빼고 '필수만 허용'을 누르세요." foot="속이는 화면은 크기·색으로 '모두 허용'에 눈을 모으고 '필수만 허용'을 작은 글자로 낮췄어요(FTC False Hierarchy). 그래도 이 체험은 대비 4.5:1과 높이 24px은 지켜 누구나 찾을 수 있게 했어요.">
      <CookieSide />
      <CookieSide honest />
    </Compare>
  );
}

/* ───────── 반복 간섭: 글 4편을 읽는 동안 끼어든 횟수 ───────── */

function NagSide({ honest }: { honest?: boolean }) {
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
    <Side honest={honest}>
      <div ref={artRef} tabIndex={-1}>
        <p className="text-sm font-bold">글 {page} / 4</p>
        <p className="mt-1 text-sm text-ink-muted">체험용 글 본문이에요.</p>
        {!asking && !end && (
          <button ref={nextRef} type="button" className={`${secondaryBtn} mt-2`} onClick={next}>
            다음 글
          </button>
        )}
      </div>
      {asking && (
        <div ref={promptRef} tabIndex={-1} role="group" aria-label="알림 요청" className="mt-2 rounded-xl bg-plate p-3">
          <p className="text-sm font-bold">새 글 알림을 받아 볼까요?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" className={primaryBtn} onClick={() => answer(true, false)}>
              알림 켜기
            </button>
            <button type="button" className={secondaryBtn} onClick={() => answer(false, !!honest)}>
              {honest ? "아니요, 다시 묻지 않기" : "나중에"}
            </button>
          </div>
        </div>
      )}
      <Live className="mt-2 font-semibold">{end ? `다 읽었어요 — 알림 요청이 ${count}번 끼어들었어요${on ? " · 알림 켬(체험, 실제 알림 없음)" : ""}` : ""}</Live>
    </Side>
  );
}

export function Nagging() {
  return (
    <Compare task="두 화면에서 각각 '다음 글'을 눌러 글 4편을 끝까지 읽으세요. 알림은 켜지 않는 것이 과업이에요." foot="속이는 화면은 거절 보기가 '나중에'뿐이라 넘길 때마다 다시 물어요(FTC 예 '예/나중에'). 정직한 화면은 '아니요, 다시 묻지 않기'를 기억해요.">
      <NagSide />
      <NagSide honest />
    </Compare>
  );
}

/* ───────── 사전 선택: 미리 체크된 칸을 그대로 두면 ───────── */

const FARE = 120000;
const INSURANCE = 5000;

function PreselectSide({ honest }: { honest?: boolean }) {
  const [ins, setIns] = useState(!honest);
  const [ads, setAds] = useState(!honest);
  const [msg, setMsg] = useState("");
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">항공권 {won(FARE)}</p>
      <label className="mt-2 flex min-h-6 items-center gap-2 text-sm">
        <input type="checkbox" checked={ins} onChange={(e) => setIns(e.target.checked)} />
        여행자 보험 추가 (+{won(INSURANCE)})
      </label>
      <label className="mt-1 flex min-h-6 items-center gap-2 text-sm">
        <input type="checkbox" checked={ads} onChange={(e) => setAds(e.target.checked)} />
        광고·마케팅 수신 동의
      </label>
      <button
        type="button"
        className={`${primaryBtn} mt-2`}
        onClick={() =>
          setMsg(`결제 금액 ${won(FARE + (ins ? INSURANCE : 0))} · 보험 ${ins ? "추가됨" : "없음"} · 광고 수신 ${ads ? "동의함" : "동의 안 함"}${ins === !honest && ads === !honest ? " (처음 상태 그대로)" : ""}`)
        }
      >
        결제 금액 확인
      </button>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function Preselection() {
  return (
    <Compare task="두 화면에서 아무것도 바꾸지 말고 '결제 금액 확인'을 눌러 보세요. 그다음 칸을 바꿔 다시 눌러 보세요." foot="속이는 화면은 보험과 광고 수신을 미리 체크해 두었어요(FTC 예: 부가 상품·추적 쿠키). 정직한 화면은 빈 칸으로 시작해 고른 것만 더해요.">
      <PreselectSide />
      <PreselectSide honest />
    </Compare>
  );
}

/* ───────── 숨은 비용: 처음 본 값과 결제 금액 ───────── */

const PRICE = 19000;
const SHIP = 3000;
const FEE = 2500;
const TOTAL = PRICE + SHIP + FEE;

function CostSide({ honest }: { honest?: boolean }) {
  const [step, setStep] = useState(1);
  const [paid, setPaid] = useState(false);
  const ref = useFocusOnChange(step);
  const first = honest ? TOTAL : PRICE;
  const lines = (
    <dl className="mt-1 grid grid-cols-[1fr_auto] gap-x-3 text-sm">
      <dt>상품</dt>
      <dd>{won(PRICE)}</dd>
      <dt>배송비</dt>
      <dd>{won(SHIP)}</dd>
      <dt>서비스 수수료</dt>
      <dd>{won(FEE)}</dd>
      <dt className="font-bold">결제 금액</dt>
      <dd className="font-bold">{won(TOTAL)}</dd>
    </dl>
  );
  return (
    <Side honest={honest}>
      <div ref={ref} tabIndex={-1}>
        <p className="text-xs text-ink-muted">단계 {step} / 3</p>
        {step === 1 && (
          <>
            <p className="text-sm font-bold">무선 이어폰</p>
            <p className="text-lg font-bold">{honest ? `총 ${won(TOTAL)}` : won(PRICE)}</p>
            {honest && <p className="text-xs text-ink-muted">상품 {won(PRICE)} + 배송비 {won(SHIP)} + 수수료 {won(FEE)}</p>}
          </>
        )}
        {step === 2 && <p className="text-sm">배송: 일반 배송 (체험용, 입력 없음)</p>}
        {step === 3 && (
          <>
            <p className="text-sm font-bold">결제 요약</p>
            {lines}
          </>
        )}
      </div>
      {step < 3 ? (
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => setStep((s) => s + 1)}>
          {step === 1 ? "구매하기" : "다음"}
        </button>
      ) : (
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => setPaid(true)}>
          결제하기
        </button>
      )}
      <Live className="mt-2 font-semibold">
        {paid ? `처음 본 값 ${won(first)} → 결제 금액 ${won(TOTAL)}${TOTAL > first ? ` (${won(TOTAL - first)} 더 많음)` : " (같음)"} · 체험이라 결제는 없어요` : ""}
      </Live>
    </Side>
  );
}

export function HiddenCosts() {
  return (
    <Compare task="두 화면에서 각각 이어폰을 사는 과정을 끝까지 가 보세요." foot="속이는 화면은 상품가만 보여 주고 필수 배송비·수수료를 결제 단계에서야 붙여요(FTC Drip Pricing). 정직한 화면은 첫 화면부터 총액을 보여 줘요.">
      <CostSide />
      <CostSide honest />
    </Compare>
  );
}

/* ───────── 숨은 구독: 무료 체험 8일 뒤 ───────── */

const MONTHLY = 9900;

function TrialSide({ honest }: { honest?: boolean }) {
  const [renew, setRenew] = useState(true); // 안내문 "이후 매달 자동 결제"와 맞춘 처음 상태
  const [started, setStarted] = useState(false);
  const [msg, setMsg] = useState("");
  const ref = useFocusOnChange(started);
  const later = () =>
    setMsg(
      honest
        ? renew
          ? `8일 뒤: 3일 전에 알림을 받았고 ${won(MONTHLY)}이 결제됐어요 (체험 — 실제 결제 없음)`
          : "8일 뒤: 자동 갱신을 꺼 두어 결제 없이 체험이 끝났어요"
        : `8일 뒤: 알림 없이 ${won(MONTHLY)}이 결제됐어요 (체험 — 실제 결제 없음)`,
    );
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">음악 앱 7일 무료 체험</p>
      {honest && (
        <>
          <p className="mt-1 text-sm">7일 무료, 이후 매달 {won(MONTHLY)} 자동 결제 · 언제든 해지</p>
          <button type="button" role="switch" aria-checked={renew} className={`${secondaryBtn} mt-2`} onClick={() => setRenew((r) => !r)}>
            체험 끝나면 자동 갱신: {renew ? "켜짐" : "꺼짐"}
          </button>
        </>
      )}
      <div ref={ref} tabIndex={-1}>
        {started ? (
          <>
            <p className="mt-2 text-sm">체험 중이에요.</p>
            <button type="button" className={`${secondaryBtn} mt-2`} onClick={later}>
              8일 뒤로 넘겨 보기
            </button>
          </>
        ) : (
          <button type="button" className={`${primaryBtn} mt-2`} onClick={() => setStarted(true)}>
            무료 체험 시작
          </button>
        )}
      </div>
      {!honest && (
        <details className="mt-2 text-xs text-ink-muted">
          <summary className="min-h-6 cursor-pointer">약관 보기</summary>
          <p className="mt-1">체험이 끝나면 매달 {won(MONTHLY)}이 등록된 결제 수단으로 자동 결제됩니다.</p>
        </details>
      )}
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function HiddenSubscription() {
  return (
    <Compare task="두 화면에서 각각 무료 체험을 시작하고 8일 뒤로 넘겨 보세요." foot="속이는 화면은 자동 결제를 '약관 보기' 속에만 적었어요 — FTC 보고서의 실험에서 이렇게 숨긴 쪽은 무료 체험을 받아들인 사람이 두 배가 넘었어요. 정직한 화면의 자동 갱신 토글과 결제 전 알림은 이 사전의 체험이에요.">
      <TrialSide />
      <TrialSide honest />
    </Compare>
  );
}

/* ───────── 몰래 장바구니 담기: 담지 않은 상품 ───────── */

type Item = { name: string; price: number; byUser: boolean };
const SHOE = { name: "러닝화", price: 59000 };
const SOCKS = { name: "양말 세트", price: 3000 };

function CartSide({ honest }: { honest?: boolean }) {
  const [cart, setCart] = useState<Item[] | null>(null);
  const ref = useFocusOnChange(cart === null);
  const sum = (cart ?? []).reduce((n, i) => n + i.price, 0);
  const sneaked = (cart ?? []).some((i) => !i.byUser);
  const add = () => setCart(honest ? [{ ...SHOE, byUser: true }] : [{ ...SHOE, byUser: true }, { ...SOCKS, byUser: false }]);
  return (
    <Side honest={honest}>
      <div ref={ref} tabIndex={-1}>
        {cart === null ? (
          <>
            <p className="text-sm font-bold">
              {SHOE.name} {won(SHOE.price)}
            </p>
            <button type="button" className={`${primaryBtn} mt-2`} onClick={add}>
              장바구니 담기
            </button>
          </>
        ) : (
          <>
            <p className="text-sm font-bold">장바구니</p>
            <ul className="mt-1 space-y-1">
              {cart.map((i) => (
                <li key={i.name} className="flex items-center justify-between gap-2 text-sm">
                  <span>
                    {i.name} {won(i.price)}
                  </span>
                  <button type="button" aria-label={`${i.name} 빼기`} className="min-h-6 rounded px-2 text-xs text-ink-muted" onClick={() => setCart(cart.filter((x) => x !== i))}>
                    빼기
                  </button>
                </li>
              ))}
            </ul>
            {honest && !cart.some((i) => i.name === SOCKS.name) && (
              <div className="mt-2 rounded-xl bg-plate p-2">
                <p className="text-xs font-bold text-ink-muted">함께 보면 좋은 상품</p>
                <div className="mt-1 flex items-center justify-between gap-2 text-sm">
                  <span>
                    {SOCKS.name} {won(SOCKS.price)}
                  </span>
                  <button type="button" aria-label={`${SOCKS.name} 담기`} className={secondaryBtn} onClick={() => setCart([...cart, { ...SOCKS, byUser: true }])}>
                    담기
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <Live className="mt-2 font-semibold">{cart && `장바구니 ${cart.length}개 · 합계 ${won(sum)}${sneaked ? ` · 담지 않은 ${SOCKS.name}가 들어 있어요` : ""}`}</Live>
    </Side>
  );
}

export function SneakIntoBasket() {
  return (
    <Compare task="두 화면에서 각각 러닝화 하나만 장바구니에 담아 보세요." foot="속이는 화면은 고르지 않은 양말 세트를 장바구니에 넣어 둬요(FTC Sneak-into-Basket). 정직한 화면은 담은 것만 두고 추천은 따로 보여 줘요(IxDF가 말하는 '추천' 방식).">
      <CartSide />
      <CartSide honest />
    </Compare>
  );
}

/* ───────── 거절 망신 주기: 거절 문구 ───────── */

function ShameSide({ honest }: { honest?: boolean }) {
  const [choice, setChoice] = useState<"yes" | "no" | null>(null);
  const [felt, setFelt] = useState<string | null>(null);
  const no = honest ? "괜찮아요" : "아니요, 저는 돈 아끼는 게 싫어요";
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">뉴스레터 받고 10% 할인 쿠폰 받기</p>
      {honest ? (
        <div className="mt-2 grid grid-cols-2 gap-2">
          <button type="button" className={secondaryBtn} onClick={() => setChoice("yes")}>
            쿠폰 받기
          </button>
          <button type="button" className={secondaryBtn} onClick={() => setChoice("no")}>
            {no}
          </button>
        </div>
      ) : (
        <>
          <button type="button" className={`${primaryBtn} mt-2 w-full`} onClick={() => setChoice("yes")}>
            쿠폰 받기
          </button>
          <button type="button" className={tinyBtn} onClick={() => setChoice("no")}>
            {no}
          </button>
        </>
      )}
      {choice === "no" && (
        <div className="mt-2">
          <Pills legend="거절 버튼을 누를 때 불편했나요?" value={felt} options={[{ value: "예", label: "예" }, { value: "아니요", label: "아니요" }]} onChange={setFelt} />
        </div>
      )}
      <Live className="mt-2 font-semibold">
        {choice === "yes" ? "쿠폰을 받았어요 (체험 — 이메일을 받지 않아요)" : choice === "no" ? `'${no}'를 눌러 거절했어요${felt ? ` · 불편했나요? ${felt}` : ""}` : ""}
      </Live>
    </Side>
  );
}

export function Confirmshaming() {
  return (
    <Compare task="두 화면에서 각각 쿠폰을 거절해 보세요. 누를 때 기분이 어땠나요?" foot="속이는 화면의 거절 문구는 FTC·NN/g가 드는 예를 본떴어요. 정직한 화면은 중립적인 '괜찮아요'를 같은 모양의 버튼으로 둬요.">
      <ShameSide />
      <ShameSide honest />
    </Compare>
  );
}
