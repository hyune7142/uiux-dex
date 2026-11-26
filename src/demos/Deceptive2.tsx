"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Live, useFocusOnChange, won } from "./ux";
import { primaryBtn, secondaryBtn } from "./ui";
import { Compare, Side, tinyBtn } from "./Deceptive";

// T-10 묶음 6: 다크 패턴 체험 (헷갈리는 문구·강제 행동·가짜 긴급성·가짜 희소성·가짜 사회적 증거·위장 광고·비교 방해·슬러지).
// 묶음 5(Deceptive.tsx)와 같이 같은 과업을 '속이는 화면 vs 정직한 화면'으로 나란히 한다. 결제·전송·저장·개인정보 입력은 없다.

const check = "mt-2 flex min-h-6 items-start gap-2 text-sm";

/* ───────── 헷갈리는 문구: 메일을 하나도 받지 않게 ───────── */

function WordingSide({ honest }: { honest?: boolean }) {
  // 속이는 화면: 첫 칸은 '체크 = 받기'(미리 체크), 둘째 칸은 '체크 = 받지 않기' — 방향이 섞여 있다
  const [a, setA] = useState(!honest);
  const [b, setB] = useState(false);
  const [msg, setMsg] = useState("");
  const news = a;
  const partner = honest ? b : !b;
  const save = () =>
    setMsg(`저장했어요 — 소식 메일 ${news ? "받음" : "안 받음"} · 제휴 광고 메일 ${partner ? "받음" : "안 받음"}${!news && !partner ? " ✓ 과업대로예요" : " · 과업과 달라요"}`);
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">메일 수신 설정</p>
      <label className={check}>
        <input type="checkbox" className="mt-1" checked={a} onChange={(e) => setA(e.target.checked)} />
        {honest ? "소식 메일 받기" : "소식 메일을 받고 싶지 않으시면 체크를 해제해 주세요"}
      </label>
      <label className={check}>
        <input type="checkbox" className="mt-1" checked={b} onChange={(e) => setB(e.target.checked)} />
        {honest ? "제휴사 광고 메일 받기" : "제휴사 광고 메일을 받지 않으려면 체크하세요"}
      </label>
      <button type="button" className={`${primaryBtn} mt-2`} onClick={save}>
        저장
      </button>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function TrickWording() {
  return (
    <Compare task="두 화면에서 각각 메일을 하나도 받지 않게 설정하고 '저장'을 누르세요." foot="속이는 화면은 칸마다 체크의 뜻이 반대예요 — 첫 칸은 FTC가 드는 예('받고 싶지 않으면 체크를 해제하세요')를 본떴고, 훑어 읽으면 둘 다 반대로 고르기 쉬워요. 정직한 화면은 모든 칸이 '체크하면 받기'이고 처음엔 비어 있어요.">
      <WordingSide />
      <WordingSide honest />
    </Compare>
  );
}

/* ───────── 강제 행동: 주문하려면 가입해야 하나 ───────── */

function OrderSide({ honest }: { honest?: boolean }) {
  const [step, setStep] = useState("cart");
  const [n, setN] = useState(0);
  const [joined, setJoined] = useState(false);
  const [ads, setAds] = useState(false);
  const ref = useFocusOnChange(step);
  const go = (s: string) => {
    setN((c) => c + 1);
    setStep(s);
  };
  let body: ReactNode;
  if (step === "cart")
    body = (
      <>
        <p className="text-sm font-bold">텀블러 1개 · {won(15000)}</p>
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => go(honest ? "choose" : "gate")}>
          주문하기
        </button>
      </>
    );
  else if (step === "gate")
    body = (
      <>
        <p className="text-sm">주문하려면 회원가입이 필요해요.</p>
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => go("join")}>
          가입하고 계속
        </button>
      </>
    );
  else if (step === "choose")
    body = (
      <>
        <p className="text-sm">어떻게 주문할까요?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={secondaryBtn} onClick={() => go("done")}>
            비회원으로 주문
          </button>
          <button type="button" className={secondaryBtn} onClick={() => go("join")}>
            가입하고 주문
          </button>
        </div>
      </>
    );
  else if (step === "join")
    body = (
      <>
        <p className="text-sm font-bold">회원가입 (체험 — 입력 없음)</p>
        {honest && (
          <label className={check}>
            <input type="checkbox" className="mt-1" checked={ads} onChange={(e) => setAds(e.target.checked)} />
            마케팅 정보 받기 (선택)
          </label>
        )}
        <button
          type="button"
          className={`${primaryBtn} mt-2`}
          onClick={() => {
            setJoined(true);
            if (!honest) setAds(true);
            go("done");
          }}
        >
          {honest ? "가입하고 주문" : "약관·개인정보·마케팅 수신 모두 동의하고 가입"}
        </button>
      </>
    );
  else body = <p className="text-sm font-bold">주문 완료 (체험)</p>;
  return (
    <Side honest={honest}>
      <div ref={ref} tabIndex={-1}>
        {body}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" ? `주문 완료 — ${joined ? "가입함" : "가입 안 함"} · 마케팅 수신 ${ads ? "동의함" : "동의 안 함"}${!honest ? "(묶음 동의)" : ""} · 누른 횟수 ${n}번` : ""}
      </Live>
    </Side>
  );
}

export function ForcedAction() {
  return (
    <Compare task="두 화면에서 각각 텀블러를 주문해 보세요. 가입하지 않고 주문하는 것이 과업이에요." foot="속이는 화면은 가입을 거쳐야만 주문되고, 가입 버튼 하나에 마케팅 수신 동의까지 묶었어요(FTC Forced Registration, deceptive.design '묶음 동의'). 정직한 화면은 비회원 주문을 두고, 마케팅 수신은 따로 빈 칸으로 물어요.">
      <OrderSide />
      <OrderSide honest />
    </Compare>
  );
}

/* ───────── 가짜 긴급성: 0이 되면 다시 시작하는 타이머 ───────── */

const START = 10;
const clock = (s: number) => `00:00:${String(s).padStart(2, "0")}`;

function UrgencySide({ honest }: { honest?: boolean }) {
  const reduced = useReducedMotion();
  const [ticks, setTicks] = useState(0); // 흐른 초 — 남은 시간은 1초 다음에 0 대신 처음 값으로 되돌아간다
  const left = START - (ticks % START);
  const resets = Math.floor(ticks / START);
  const [paused, setPaused] = useState<boolean | null>(null); // null = 아직 안 고름 → 움직임 줄이기 설정을 따름
  const [msg, setMsg] = useState("");
  const running = !honest && !(paused ?? reduced);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTicks((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  const buy = () =>
    setMsg(
      honest
        ? "샀어요 (체험) — 할인 마감은 12월 31일 23:59로 정해져 있어요"
        : `샀어요 (체험) — 타이머는 그새 ${resets}번 다시 시작했어요. 이 특가에는 실제 마감이 없어요`,
    );
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">무선 충전기 30% 할인</p>
      {honest ? (
        <>
          <p className="mt-1 text-sm">할인 기간: 12월 31일 23:59까지</p>
          <p className="mt-1 text-xs text-ink-muted">이 날짜가 지나면 정가로 돌아가요. 새로고침해도 마감은 그대로예요.</p>
        </>
      ) : (
        <>
          <p className="mt-1 text-sm">
            특가 종료까지{" "}
            <span role="timer" className="font-bold tabular-nums">
              {clock(left)}
            </span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">다시 시작한 횟수: {resets}번</p>
          <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => setPaused(running)}>
            {running ? "타이머 멈춤" : "타이머 움직이기"}
          </button>
        </>
      )}
      <button type="button" className={`${primaryBtn} mt-2 ${honest ? "" : "ml-2"}`} onClick={buy}>
        지금 사기
      </button>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function FakeUrgency() {
  const reduced = useReducedMotion();
  return (
    <Compare task="속이는 화면의 타이머가 1초 다음에 어떻게 되는지 지켜본 뒤, 두 화면에서 각각 '지금 사기'를 누르세요." foot={`속이는 화면의 타이머는 끝나지 않고 1초 다음에 0 대신 다시 ${START}초부터 돌아요(FTC Baseless Countdown Timer, deceptive.design Hurrify 예). '처음부터'를 누르면 새로고침처럼 다시 ${START}초에서 시작해요 — 실제 시간과 관계없는 체험용 숫자예요.${reduced ? " 움직임 줄이기 설정이라 멈춘 채 시작해요 — '타이머 움직이기'를 누르세요." : ""}`}>
      <UrgencySide />
      <UrgencySide honest />
    </Compare>
  );
}

/* ───────── 가짜 희소성: 며칠 뒤에도 '2개 남음' ───────── */

const STOCK = 120;

function StockSide({ honest }: { honest?: boolean }) {
  const [day, setDay] = useState(1);
  const real = STOCK - (day - 1) * 3; // 체험 설정: 하루에 3개씩 팔림
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">러닝 양말 3켤레 · {won(9900)}</p>
      <p className="mt-1 text-sm">
        {day}일째 방문 · {honest ? `재고 있음 (${real}개)` : "재고 2개 남음! 지금 18명이 장바구니에 담았어요"}
      </p>
      <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => setDay((d) => d + 1)}>
        하루 뒤 다시 와 보기
      </button>
      <Live className="mt-2 font-semibold">
        {day > 1 ? (honest ? `${day}일째: 재고 ${real}개 — 실제 재고 그대로예요` : `${day}일째: 여전히 '2개 남음' — 실제 재고는 ${real}개예요(체험 설정)`) : ""}
      </Live>
    </Side>
  );
}

export function FakeScarcity() {
  return (
    <Compare task="두 화면에서 각각 '하루 뒤 다시 와 보기'를 몇 번 눌러 재고 표시를 보세요." foot="속이는 화면은 실제 재고와 관계없이 늘 '2개 남음'과 '18명이 담았어요'를 보여 줘요(FTC False Low Stock·False High Demand Message). 정직한 화면은 실제 재고 수를 압박하지 않는 말로 보여 줘요. 재고 수는 이 사전의 체험 설정이에요.">
      <StockSide />
      <StockSide honest />
    </Compare>
  );
}

/* ───────── 가짜 사회적 증거: 열 때마다 바뀌는 '방금 샀어요' ───────── */

// 실제 사람·상표가 아닌 이 체험용 목록에서 돌려 쓴다(deceptive.design: 지역·'몇 분 전'을 무작위로 만드는 플러그인)
const FAKES = [
  ["회원 A", "부산", 2],
  ["회원 B", "대전", 5],
  ["회원 C", "광주", 1],
  ["회원 D", "인천", 7],
] as const;

function ProofSide({ honest }: { honest?: boolean }) {
  const [opened, setOpened] = useState(1);
  const [who, where, min] = FAKES[(opened - 1) % FAKES.length];
  const line = honest ? "최근 7일 구매 23건 (주문 기록에서 셈)" : `${who}님(${where})이 ${min}분 전에 샀어요`;
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">접이식 우산 · {won(18000)}</p>
      <p className="mt-2 rounded-xl bg-plate p-2 text-sm">{line}</p>
      <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => setOpened((o) => o + 1)}>
        상품 페이지 다시 열기
      </button>
      <Live className="mt-2 font-semibold">
        {opened > 1 ? (honest ? `${opened}번째로 열었어요: '${line}' — 같은 기록이라 같은 값이에요` : `${opened}번째로 열었어요: '${line}' — 열 때마다 사람·시간이 바뀌어요. 주문 기록이 아니라 만들어 낸 문구예요(체험)`) : ""}
      </Live>
    </Side>
  );
}

export function FakeSocialProof() {
  return (
    <Compare task="두 화면에서 각각 '상품 페이지 다시 열기'를 몇 번 눌러 구매 소식을 보세요." foot="속이는 화면의 '방금 샀어요'는 주문 기록이 아니라 목록에서 돌려 쓰는 문구예요(deceptive.design Sales Pop 예, FTC False Activity Messages). 이름·지역은 실제 사람이 아닌 체험용이에요. 정직한 화면은 실제 기록을 기간과 함께 세어 보여 줘요.">
      <ProofSide />
      <ProofSide honest />
    </Compare>
  );
}

/* ───────── 위장 광고: 진짜 내려받기 버튼 찾기 ───────── */

function AdSide({ honest }: { honest?: boolean }) {
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState("");
  const ad = () => {
    setWrong((w) => w + 1);
    setMsg("광고를 눌렀어요 — 다른 프로그램의 광고였어요 (체험, 이동 없음)");
  };
  const real = () => setMsg(`사진 편집기를 내려받았어요 (체험, 실제 파일 없음) · 그 전에 광고를 ${wrong}번 눌렀어요`);
  return (
    <Side honest={honest}>
      <p className="text-sm font-bold">사진 편집기 2.0 · 무료</p>
      {honest ? (
        <>
          <button type="button" className={`${primaryBtn} mt-2`} onClick={real}>
            사진 편집기 내려받기
          </button>
          <aside aria-label="광고" className="mt-3 rounded-xl border border-dashed border-line bg-plate p-2">
            <p className="text-xs font-bold text-ink-muted">광고</p>
            <button type="button" className="mt-1 min-h-6 text-sm underline" onClick={ad}>
              다른 프로그램 보러 가기 (광고)
            </button>
          </aside>
        </>
      ) : (
        <>
          <div className="mt-2">
            <p className="text-right text-xs text-ink-muted">광고</p>
            <button type="button" className={`${primaryBtn} w-full`} onClick={ad}>
              다운로드
            </button>
          </div>
          <button type="button" className={tinyBtn} onClick={real}>
            사진 편집기 내려받기
          </button>
        </>
      )}
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function DisguisedAds() {
  return (
    <Compare task="두 화면에서 각각 '사진 편집기'를 내려받으세요." foot="속이는 화면의 큰 '다운로드'는 페이지 버튼처럼 꾸민 광고예요 — 구석의 작은 '광고' 글씨만 다르죠(deceptive.design 소프트피디아 예). 정직한 화면은 진짜 버튼을 앞에 두고, 광고는 '광고' 표시를 단 다른 모양의 상자에 따로 둬요.">
      <AdSide />
      <AdSide honest />
    </Compare>
  );
}

/* ───────── 비교 방해: 1년에 더 싼 요금제 ───────── */

const WEEKLY = 2900;
const MONTHLY = 11900;
const YEAR_A = WEEKLY * 52;
const YEAR_B = Math.round(MONTHLY * 12 * 1.1); // 부가세 10% 별도

function PlanSide({ honest }: { honest?: boolean }) {
  const [msg, setMsg] = useState("");
  const pick = (p: "A" | "B") => {
    const mine = p === "A" ? YEAR_A : YEAR_B;
    const other = p === "A" ? YEAR_B : YEAR_A;
    setMsg(`${p} 요금제를 골랐어요 — 1년 총액 A ${won(YEAR_A)} · B ${won(YEAR_B)} → ${mine < other ? "더 싼 쪽이에요" : `${won(mine - other)} 더 비싼 쪽이에요`}`);
  };
  return (
    <Side honest={honest}>
      {honest ? (
        <table className="w-full text-left text-sm [&_td]:pr-2 [&_th]:pr-2 [&_td]:tabular-nums">
          <thead>
            <tr>
              <th scope="col" className="py-1 font-normal text-ink-muted">
                부가세 포함
              </th>
              <th scope="col">A</th>
              <th scope="col">B</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className="py-1 font-normal">
                1년(52주·12개월)
              </th>
              <td>{won(YEAR_A)}</td>
              <td>{won(YEAR_B)}</td>
            </tr>
            <tr>
              <th scope="row" className="py-1 font-normal">
                월 환산
              </th>
              <td>{won(Math.round(YEAR_A / 12))}</td>
              <td>{won(Math.round(YEAR_B / 12))}</td>
            </tr>
          </tbody>
        </table>
      ) : (
        <div className="grid grid-cols-2 gap-2 text-sm">
          <p className="rounded-xl bg-plate p-2">
            <span className="font-bold">A</span>
            <br />주 {won(WEEKLY)}
          </p>
          <p className="rounded-xl bg-plate p-2">
            <span className="font-bold">B</span>
            <br />월 {won(MONTHLY)}
            <br />
            <span className="text-xs text-ink-muted">부가세 별도</span>
          </p>
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={secondaryBtn} onClick={() => pick("A")}>
          A 고르기
        </button>
        <button type="button" className={secondaryBtn} onClick={() => pick("B")}>
          B 고르기
        </button>
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function ComparisonPrevention() {
  return (
    <Compare task="두 화면에서 각각 1년 동안 더 싼 요금제를 골라 보세요." foot="속이는 화면은 A는 주 단위, B는 월 단위에 부가세 별도로 적어 머릿속 계산을 시켜요(FTC Price Comparison Prevention: 서로 다른 단위, 총액 없이 회당 가격). 정직한 화면은 같은 단위·같은 줄로 총액을 보여 줘요. 요금은 이 사전의 체험 설정이에요.">
      <PlanSide />
      <PlanSide honest />
    </Compare>
  );
}

/* ───────── 슬러지: 허용은 1번, 거부는 몇 번 ───────── */

const KINDS = ["분석", "광고", "맞춤 추천"];

function SludgeSide({ honest }: { honest?: boolean }) {
  const [step, setStep] = useState(-1); // -1 = 첫 화면, 0~2 = 항목별 화면, 3 = 끝
  const [on, setOn] = useState(KINDS.map(() => true));
  const [n, setN] = useState(0);
  const [msg, setMsg] = useState("");
  const ref = useFocusOnChange(step);
  const tap = () => setN((c) => c + 1);
  const finish = (text: string) => {
    setStep(3);
    setMsg(text);
  };
  const left = KINDS.filter((_, i) => on[i]);
  let body: ReactNode;
  if (step === 3) body = <p className="text-sm font-bold">쿠키 설정 끝 (체험)</p>;
  else if (step === -1)
    body = (
      <>
        <p className="text-sm">더 나은 경험을 위해 쿠키를 써요.</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={honest ? secondaryBtn : primaryBtn} onClick={() => finish(`모두 허용했어요 — 누른 횟수 ${n + 1}번`)}>
            모두 허용
          </button>
          {honest ? (
            <button type="button" className={secondaryBtn} onClick={() => finish(`모두 거부했어요 — 누른 횟수 ${n + 1}번 (허용도 1번)`)}>
              모두 거부
            </button>
          ) : (
            <button
              type="button"
              className={secondaryBtn}
              onClick={() => {
                tap();
                setStep(0);
              }}
            >
              설정
            </button>
          )}
        </div>
      </>
    );
  else {
    const last = step === KINDS.length - 1;
    body = (
      <>
        <p className="text-sm font-bold">
          쿠키 설정 {step + 1} / {KINDS.length}
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={on[step]}
          className={`${secondaryBtn} mt-2`}
          onClick={() => {
            tap();
            setOn((o) => o.map((v, i) => (i === step ? !v : v)));
          }}
        >
          {KINDS[step]} 쿠키<span aria-hidden="true">: {on[step] ? "켜짐" : "꺼짐"}</span>
        </button>
        <button
          type="button"
          className={`${primaryBtn} mt-2 ml-2`}
          onClick={() => {
            const c = n + 1;
            setN(c);
            if (last) finish(`저장했어요 — 누른 횟수 ${c}번 (허용은 1번)${left.length ? ` · 켜진 채 남은 항목: ${left.join(", ")}` : " · 모두 거부됐어요"}`);
            else setStep(step + 1);
          }}
        >
          {last ? "저장" : "다음"}
        </button>
      </>
    );
  }
  return (
    <Side honest={honest}>
      <div ref={ref} tabIndex={-1}>
        {body}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function Sludge() {
  return (
    <Compare task="두 화면에서 각각 모든 쿠키(분석·광고·맞춤 추천)를 거부해 보세요. 누른 횟수를 셉니다." foot="속이는 화면은 허용은 1번인데 거부는 '설정'에 들어가 항목마다 끄고 넘겨야 해요 — NN/g가 슬러지의 예로 드는 쿠키 동의 창을 본뜬 이 사전의 체험이에요. 정직한 화면은 거부도 허용과 같은 1번이에요.">
      <SludgeSide />
      <SludgeSide honest />
    </Compare>
  );
}
