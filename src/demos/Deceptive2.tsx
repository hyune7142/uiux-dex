"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Live, useFocusOnChange, won } from "./ux";
import { primaryBtn, secondaryBtn } from "./ui";
import { Compare, Side, tinyBtn } from "./Deceptive";
import type { Locale } from "@/lib/i18n";

// T-10 묶음 6: 다크 패턴 체험 (헷갈리는 문구·강제 행동·가짜 긴급성·가짜 희소성·가짜 사회적 증거·위장 광고·비교 방해·슬러지).
// 묶음 5(Deceptive.tsx)와 같이 같은 과업을 '속이는 화면 vs 정직한 화면'으로 나란히 한다. 결제·전송·저장·개인정보 입력은 없다.

const check = "mt-2 flex min-h-6 items-start gap-2 text-sm";

/* ───────── 헷갈리는 문구: 메일을 하나도 받지 않게 ───────── */

const WORDING_TEXT = {
  ko: {
    saved: (news: boolean, partner: boolean) =>
      `저장했어요 — 소식 메일 ${news ? "받음" : "안 받음"} · 제휴 광고 메일 ${partner ? "받음" : "안 받음"}${!news && !partner ? " ✓ 과업대로예요" : " · 과업과 달라요"}`,
    title: "메일 수신 설정",
    newsHonest: "소식 메일 받기",
    newsTrick: "소식 메일을 받고 싶지 않으시면 체크를 해제해 주세요",
    partnerHonest: "제휴사 광고 메일 받기",
    partnerTrick: "제휴사 광고 메일을 받지 않으려면 체크하세요",
    save: "저장",
    task: "두 화면에서 각각 메일을 하나도 받지 않게 설정하고 '저장'을 누르세요.",
    foot: "속이는 화면은 칸마다 체크의 뜻이 반대예요 — 첫 칸은 FTC가 드는 예('받고 싶지 않으면 체크를 해제하세요')를 본떴고, 훑어 읽으면 둘 다 반대로 고르기 쉬워요. 정직한 화면은 모든 칸이 '체크하면 받기'이고 처음엔 비어 있어요.",
  },
  en: {
    saved: (news: boolean, partner: boolean) =>
      `Saved — email updates ${news ? "on" : "off"} · partner ad emails ${partner ? "on" : "off"}${!news && !partner ? " ✓ That matches the task" : " · That's not what the task asked"}`,
    title: "Email preferences",
    newsHonest: "Receive email updates",
    newsTrick: "Uncheck the box if you prefer not to receive email updates",
    partnerHonest: "Receive partner ad emails",
    partnerTrick: "Check this box if you don't want to receive partner ad emails",
    save: "Save",
    task: "On each screen, set it so you get no emails at all, then press 'Save'.",
    foot: "On the deceptive screen, checking means the opposite thing in each box — the first copies the FTC's example ('Uncheck the box if you prefer not to receive email updates'), and if you skim it's easy to get both backwards. On the honest screen every box means 'check to receive' and starts empty.",
  },
};

function WordingSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = WORDING_TEXT[locale];
  // 속이는 화면: 첫 칸은 '체크 = 받기'(미리 체크), 둘째 칸은 '체크 = 받지 않기' — 방향이 섞여 있다
  const [a, setA] = useState(!honest);
  const [b, setB] = useState(false);
  const [msg, setMsg] = useState("");
  const news = a;
  const partner = honest ? b : !b;
  const save = () => setMsg(tx.saved(news, partner));
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.title}</p>
      <label className={check}>
        <input type="checkbox" className="mt-1" checked={a} onChange={(e) => setA(e.target.checked)} />
        {honest ? tx.newsHonest : tx.newsTrick}
      </label>
      <label className={check}>
        <input type="checkbox" className="mt-1" checked={b} onChange={(e) => setB(e.target.checked)} />
        {honest ? tx.partnerHonest : tx.partnerTrick}
      </label>
      <button type="button" className={`${primaryBtn} mt-2`} onClick={save}>
        {tx.save}
      </button>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function TrickWording({ locale = "ko" }: { locale?: Locale }) {
  const tx = WORDING_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <WordingSide locale={locale} />
      <WordingSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 강제 행동: 주문하려면 가입해야 하나 ───────── */

const ORDER_TEXT = {
  ko: {
    item: `텀블러 1개 · ${won(15000)}`,
    order: "주문하기",
    gate: "주문하려면 회원가입이 필요해요.",
    joinGo: "가입하고 계속",
    how: "어떻게 주문할까요?",
    guest: "비회원으로 주문",
    joinOrder: "가입하고 주문",
    join: "회원가입 (체험 — 입력 없음)",
    marketing: "마케팅 정보 받기 (선택)",
    bundle: "약관·개인정보·마케팅 수신 모두 동의하고 가입",
    done: "주문 완료 (체험)",
    live: (joined: boolean, ads: boolean, bundled: boolean, n: number) =>
      `주문 완료 — ${joined ? "가입함" : "가입 안 함"} · 마케팅 수신 ${ads ? "동의함" : "동의 안 함"}${bundled ? "(묶음 동의)" : ""} · 누른 횟수 ${n}번`,
    task: "두 화면에서 각각 텀블러를 주문해 보세요. 가입하지 않고 주문하는 것이 과업이에요.",
    foot: "속이는 화면은 가입을 거쳐야만 주문되고, 가입 버튼 하나에 마케팅 수신 동의까지 묶었어요(FTC Forced Registration, deceptive.design '묶음 동의'). 정직한 화면은 비회원 주문을 두고, 마케팅 수신은 따로 빈 칸으로 물어요.",
  },
  en: {
    item: "1 tumbler · $15.00",
    order: "Order",
    gate: "Create an account to continue with your purchase.",
    joinGo: "Sign up and continue",
    how: "How would you like to order?",
    guest: "Order as a guest",
    joinOrder: "Sign up and order",
    join: "Sign up (demo — nothing to enter)",
    marketing: "Receive marketing messages (optional)",
    bundle: "Agree to the terms, privacy policy and marketing messages, and sign up",
    done: "Order complete (demo)",
    live: (joined: boolean, ads: boolean, bundled: boolean, n: number) =>
      `Order complete — ${joined ? "signed up" : "didn't sign up"} · marketing messages ${ads ? "agreed" : "not agreed"}${bundled ? " (bundled consent)" : ""} · ${n} ${n === 1 ? "press" : "presses"}`,
    task: "Order the tumbler on each screen. The task is to order without signing up.",
    foot: "The deceptive screen only lets you order after signing up, and bundles marketing consent into the single sign-up button (FTC forced registration, deceptive.design 'bundled consent'). The honest screen offers guest checkout and asks about marketing separately, with an empty box.",
  },
};

function OrderSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = ORDER_TEXT[locale];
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
        <p className="text-sm font-bold">{tx.item}</p>
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => go(honest ? "choose" : "gate")}>
          {tx.order}
        </button>
      </>
    );
  else if (step === "gate")
    body = (
      <>
        <p className="text-sm">{tx.gate}</p>
        <button type="button" className={`${primaryBtn} mt-2`} onClick={() => go("join")}>
          {tx.joinGo}
        </button>
      </>
    );
  else if (step === "choose")
    body = (
      <>
        <p className="text-sm">{tx.how}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={secondaryBtn} onClick={() => go("done")}>
            {tx.guest}
          </button>
          <button type="button" className={secondaryBtn} onClick={() => go("join")}>
            {tx.joinOrder}
          </button>
        </div>
      </>
    );
  else if (step === "join")
    body = (
      <>
        <p className="text-sm font-bold">{tx.join}</p>
        {honest && (
          <label className={check}>
            <input type="checkbox" className="mt-1" checked={ads} onChange={(e) => setAds(e.target.checked)} />
            {tx.marketing}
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
          {honest ? tx.joinOrder : tx.bundle}
        </button>
      </>
    );
  else body = <p className="text-sm font-bold">{tx.done}</p>;
  return (
    <Side honest={honest} locale={locale}>
      <div ref={ref} tabIndex={-1}>
        {body}
      </div>
      <Live className="mt-2 font-semibold">
        {step === "done" ? tx.live(joined, ads, !honest, n) : ""}
      </Live>
    </Side>
  );
}

export function ForcedAction({ locale = "ko" }: { locale?: Locale }) {
  const tx = ORDER_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <OrderSide locale={locale} />
      <OrderSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 가짜 긴급성: 0이 되면 다시 시작하는 타이머 ───────── */

const START = 10;
const clock = (s: number) => `00:00:${String(s).padStart(2, "0")}`;

const URGENCY_TEXT = {
  ko: {
    boughtHonest: "샀어요 (체험) — 할인 마감은 12월 31일 23:59로 정해져 있어요",
    boughtFake: (resets: number) => `샀어요 (체험) — 타이머는 그새 ${resets}번 다시 시작했어요. 이 특가에는 실제 마감이 없어요`,
    title: "무선 충전기 30% 할인",
    period: "할인 기간: 12월 31일 23:59까지",
    periodNote: "이 날짜가 지나면 정가로 돌아가요. 새로고침해도 마감은 그대로예요.",
    endsIn: "특가 종료까지",
    restarts: (resets: number) => `다시 시작한 횟수: ${resets}번`,
    pause: "타이머 멈춤",
    play: "타이머 움직이기",
    buy: "지금 사기",
    task: "속이는 화면의 타이머가 1초 다음에 어떻게 되는지 지켜본 뒤, 두 화면에서 각각 '지금 사기'를 누르세요.",
    foot: (reduced: boolean) =>
      `속이는 화면의 타이머는 끝나지 않고 1초 다음에 0 대신 다시 ${START}초부터 돌아요(FTC Baseless Countdown Timer, deceptive.design Hurrify 예). '처음부터'를 누르면 새로고침처럼 다시 ${START}초에서 시작해요 — 실제 시간과 관계없는 체험용 숫자예요.${reduced ? " 움직임 줄이기 설정이라 멈춘 채 시작해요 — '타이머 움직이기'를 누르세요." : ""}`,
  },
  en: {
    boughtHonest: "Bought (demo) — the sale is set to end on December 31 at 23:59",
    boughtFake: (resets: number) =>
      `Bought (demo) — meanwhile the timer restarted ${resets} ${resets === 1 ? "time" : "times"}. This deal has no real deadline`,
    title: "Wireless charger 30% off",
    period: "Sale ends: December 31, 23:59",
    periodNote: "After this date it goes back to full price. Refreshing doesn't change the deadline.",
    endsIn: "Deal ends in",
    restarts: (resets: number) => `Times restarted: ${resets}`,
    pause: "Pause timer",
    play: "Run timer",
    buy: "Buy now",
    task: "Watch what the deceptive screen's timer does after 1 second, then press 'Buy now' on each screen.",
    foot: (reduced: boolean) =>
      `The deceptive screen's timer never ends: after 1 second it jumps back to ${START} seconds instead of 0 (FTC Baseless Countdown Timer, deceptive.design Hurrify example). Pressing 'Start over' restarts it at ${START} seconds, like a refresh — the numbers are for the demo and unrelated to real time.${reduced ? " Because reduce motion is on, it starts paused — press 'Run timer'." : ""}`,
  },
};

function UrgencySide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = URGENCY_TEXT[locale];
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
      honest ? tx.boughtHonest : tx.boughtFake(resets),
    );
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.title}</p>
      {honest ? (
        <>
          <p className="mt-1 text-sm">{tx.period}</p>
          <p className="mt-1 text-xs text-ink-muted">{tx.periodNote}</p>
        </>
      ) : (
        <>
          <p className="mt-1 text-sm">
            {tx.endsIn}{" "}
            <span role="timer" className="font-bold tabular-nums">
              {clock(left)}
            </span>
          </p>
          <p className="mt-1 text-xs text-ink-muted">{tx.restarts(resets)}</p>
          <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => setPaused(running)}>
            {running ? tx.pause : tx.play}
          </button>
        </>
      )}
      <button type="button" className={`${primaryBtn} mt-2 ${honest ? "" : "ml-2"}`} onClick={buy}>
        {tx.buy}
      </button>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function FakeUrgency({ locale = "ko" }: { locale?: Locale }) {
  const tx = URGENCY_TEXT[locale];
  const reduced = useReducedMotion();
  return (
    <Compare task={tx.task} foot={tx.foot(reduced)} locale={locale}>
      <UrgencySide locale={locale} />
      <UrgencySide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 가짜 희소성: 며칠 뒤에도 '2개 남음' ───────── */

const STOCK = 120;

const STOCK_TEXT = {
  ko: {
    title: `러닝 양말 3켤레 · ${won(9900)}`,
    status: (day: number, honest: boolean | undefined, real: number) =>
      `${day}일째 방문 · ${honest ? `재고 있음 (${real}개)` : "재고 2개 남음! 지금 18명이 장바구니에 담았어요"}`,
    again: "하루 뒤 다시 와 보기",
    liveHonest: (day: number, real: number) => `${day}일째: 재고 ${real}개 — 실제 재고 그대로예요`,
    liveFake: (day: number, real: number) => `${day}일째: 여전히 '2개 남음' — 실제 재고는 ${real}개예요(체험 설정)`,
    task: "두 화면에서 각각 '하루 뒤 다시 와 보기'를 몇 번 눌러 재고 표시를 보세요.",
    foot: "속이는 화면은 실제 재고와 관계없이 늘 '2개 남음'과 '18명이 담았어요'를 보여 줘요(FTC False Low Stock·False High Demand Message). 정직한 화면은 실제 재고 수를 압박하지 않는 말로 보여 줘요. 재고 수는 이 사전의 체험 설정이에요.",
  },
  en: {
    title: "Running socks, 3 pairs · $9.90",
    status: (day: number, honest: boolean | undefined, real: number) =>
      `Visit on day ${day} · ${honest ? `In stock (${real})` : "Only 2 left! 18 people have this in their cart right now"}`,
    again: "Come back a day later",
    liveHonest: (day: number, real: number) => `Day ${day}: ${real} in stock — the real stock, as is`,
    liveFake: (day: number, real: number) => `Day ${day}: still 'Only 2 left' — real stock is ${real} (demo setting)`,
    task: "On each screen, press 'Come back a day later' a few times and watch the stock label.",
    foot: "The deceptive screen always shows 'Only 2 left' and '18 people have this in their cart', whatever the real stock (FTC False Low Stock · False High Demand Message). The honest screen shows the real stock count in wording that doesn't pressure. The stock numbers are this dictionary's demo setting.",
  },
};

function StockSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = STOCK_TEXT[locale];
  const [day, setDay] = useState(1);
  const real = STOCK - (day - 1) * 3; // 체험 설정: 하루에 3개씩 팔림
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.title}</p>
      <p className="mt-1 text-sm">{tx.status(day, honest, real)}</p>
      <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => setDay((d) => d + 1)}>
        {tx.again}
      </button>
      <Live className="mt-2 font-semibold">
        {day > 1 ? (honest ? tx.liveHonest(day, real) : tx.liveFake(day, real)) : ""}
      </Live>
    </Side>
  );
}

export function FakeScarcity({ locale = "ko" }: { locale?: Locale }) {
  const tx = STOCK_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <StockSide locale={locale} />
      <StockSide honest locale={locale} />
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
const FAKES_EN = [
  ["Member A", "Boston", 2],
  ["Member B", "Denver", 5],
  ["Member C", "Austin", 1],
  ["Member D", "Seattle", 7],
] as const;

const PROOF_TEXT = {
  ko: {
    fakes: FAKES,
    honestLine: "최근 7일 구매 23건 (주문 기록에서 셈)",
    fakeLine: (who: string, where: string, min: number) => `${who}님(${where})이 ${min}분 전에 샀어요`,
    title: `접이식 우산 · ${won(18000)}`,
    reopen: "상품 페이지 다시 열기",
    liveHonest: (n: number, line: string) => `${n}번째로 열었어요: '${line}' — 같은 기록이라 같은 값이에요`,
    liveFake: (n: number, line: string) => `${n}번째로 열었어요: '${line}' — 열 때마다 사람·시간이 바뀌어요. 주문 기록이 아니라 만들어 낸 문구예요(체험)`,
    task: "두 화면에서 각각 '상품 페이지 다시 열기'를 몇 번 눌러 구매 소식을 보세요.",
    foot: "속이는 화면의 '방금 샀어요'는 주문 기록이 아니라 목록에서 돌려 쓰는 문구예요(deceptive.design Sales Pop 예, FTC False Activity Messages). 이름·지역은 실제 사람이 아닌 체험용이에요. 정직한 화면은 실제 기록을 기간과 함께 세어 보여 줘요.",
  },
  en: {
    fakes: FAKES_EN,
    honestLine: "23 purchases in the last 7 days (counted from order records)",
    fakeLine: (who: string, where: string, min: number) => `${who} (${where}) bought this ${min} ${min === 1 ? "minute" : "minutes"} ago`,
    title: "Folding umbrella · $18.00",
    reopen: "Reopen product page",
    liveHonest: (n: number, line: string) => `Opened ${n} times: '${line}' — same records, same value`,
    liveFake: (n: number, line: string) =>
      `Opened ${n} times: '${line}' — the person and time change on every visit. It's made-up text, not order records (demo)`,
    task: "On each screen, press 'Reopen product page' a few times and watch the purchase notice.",
    foot: "The deceptive screen's 'just bought' line isn't from order records — it cycles through a list (deceptive.design Sales Pop example, FTC False Activity Messages). The names and places are for the demo, not real people. The honest screen counts real records and shows the time period.",
  },
};

function ProofSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = PROOF_TEXT[locale];
  const [opened, setOpened] = useState(1);
  const [who, where, min] = tx.fakes[(opened - 1) % tx.fakes.length];
  const line = honest ? tx.honestLine : tx.fakeLine(who, where, min);
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.title}</p>
      <p className="mt-2 rounded-xl bg-plate p-2 text-sm">{line}</p>
      <button type="button" className={`${secondaryBtn} mt-2`} onClick={() => setOpened((o) => o + 1)}>
        {tx.reopen}
      </button>
      <Live className="mt-2 font-semibold">
        {opened > 1 ? (honest ? tx.liveHonest(opened, line) : tx.liveFake(opened, line)) : ""}
      </Live>
    </Side>
  );
}

export function FakeSocialProof({ locale = "ko" }: { locale?: Locale }) {
  const tx = PROOF_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <ProofSide locale={locale} />
      <ProofSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 위장 광고: 진짜 내려받기 버튼 찾기 ───────── */

const AD_TEXT = {
  ko: {
    adMsg: "광고를 눌렀어요 — 다른 프로그램의 광고였어요 (체험, 이동 없음)",
    realMsg: (wrong: number) => `사진 편집기를 내려받았어요 (체험, 실제 파일 없음) · 그 전에 광고를 ${wrong}번 눌렀어요`,
    title: "사진 편집기 2.0 · 무료",
    download: "사진 편집기 내려받기",
    ad: "광고",
    other: "다른 프로그램 보러 가기 (광고)",
    fakeDownload: "다운로드",
    task: "두 화면에서 각각 '사진 편집기'를 내려받으세요.",
    foot: "속이는 화면의 큰 '다운로드'는 페이지 버튼처럼 꾸민 광고예요 — 구석의 작은 '광고' 글씨만 다르죠(deceptive.design 소프트피디아 예). 정직한 화면은 진짜 버튼을 앞에 두고, 광고는 '광고' 표시를 단 다른 모양의 상자에 따로 둬요.",
  },
  en: {
    adMsg: "You clicked an ad — it was an ad for a different program (demo, no navigation)",
    realMsg: (wrong: number) =>
      `Photo editor downloaded (demo, no real file) · before that you clicked the ad ${wrong} ${wrong === 1 ? "time" : "times"}`,
    title: "Photo Editor 2.0 · Free",
    download: "Download Photo Editor",
    ad: "Ad",
    other: "See another program (ad)",
    fakeDownload: "Download",
    task: "On each screen, download the 'Photo Editor'.",
    foot: "The big 'Download' on the deceptive screen is an ad dressed up as the page's button — only the tiny 'Ad' label in the corner sets it apart (deceptive.design Softpedia example). The honest screen puts the real button first and keeps the ad separate, in a differently styled box labeled 'Ad'.",
  },
};

function AdSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = AD_TEXT[locale];
  const [wrong, setWrong] = useState(0);
  const [msg, setMsg] = useState("");
  const ad = () => {
    setWrong((w) => w + 1);
    setMsg(tx.adMsg);
  };
  const real = () => setMsg(tx.realMsg(wrong));
  return (
    <Side honest={honest} locale={locale}>
      <p className="text-sm font-bold">{tx.title}</p>
      {honest ? (
        <>
          <button type="button" className={`${primaryBtn} mt-2`} onClick={real}>
            {tx.download}
          </button>
          <aside aria-label={tx.ad} className="mt-3 rounded-xl border border-dashed border-line bg-plate p-2">
            <p className="text-xs font-bold text-ink-muted">{tx.ad}</p>
            <button type="button" className="mt-1 min-h-6 text-sm underline" onClick={ad}>
              {tx.other}
            </button>
          </aside>
        </>
      ) : (
        <>
          <div className="mt-2">
            <p className="text-right text-xs text-ink-muted">{tx.ad}</p>
            <button type="button" className={`${primaryBtn} w-full`} onClick={ad}>
              {tx.fakeDownload}
            </button>
          </div>
          <button type="button" className={tinyBtn} onClick={real}>
            {tx.download}
          </button>
        </>
      )}
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function DisguisedAds({ locale = "ko" }: { locale?: Locale }) {
  const tx = AD_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <AdSide locale={locale} />
      <AdSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 비교 방해: 1년에 더 싼 요금제 ───────── */

const WEEKLY = 2900;
const MONTHLY = 11900;
const YEAR_A = WEEKLY * 52;
const YEAR_B = Math.round(MONTHLY * 12 * 1.1); // 부가세 10% 별도

const PLAN_TEXT = {
  ko: {
    money: won,
    picked: (p: string, a: string, b: string, more: string | null) => `${p} 요금제를 골랐어요 — 1년 총액 A ${a} · B ${b} → ${more ? `${more} 더 비싼 쪽이에요` : "더 싼 쪽이에요"}`,
    taxIn: "부가세 포함",
    year: "1년(52주·12개월)",
    perMonth: "월 환산",
    weekly: (m: string) => `주 ${m}`,
    monthly: (m: string) => `월 ${m}`,
    taxOut: "부가세 별도",
    pick: (p: string) => `${p} 고르기`,
    task: "두 화면에서 각각 1년 동안 더 싼 요금제를 골라 보세요.",
    foot: "속이는 화면은 A는 주 단위, B는 월 단위에 부가세 별도로 적어 머릿속 계산을 시켜요(FTC Price Comparison Prevention: 서로 다른 단위, 총액 없이 회당 가격). 정직한 화면은 같은 단위·같은 줄로 총액을 보여 줘요. 요금은 이 사전의 체험 설정이에요.",
  },
  en: {
    money: (n: number) => `$${(n / 1000).toFixed(2)}`,
    picked: (p: string, a: string, b: string, more: string | null) => `You picked plan ${p} — yearly total A ${a} · B ${b} → ${more ? `it costs ${more} more` : "it's the cheaper one"}`,
    taxIn: "Tax included",
    year: "1 year (52 weeks · 12 months)",
    perMonth: "Per month",
    weekly: (m: string) => `${m} a week`,
    monthly: (m: string) => `${m} a month`,
    taxOut: "plus 10% tax",
    pick: (p: string) => `Choose ${p}`,
    task: "On each screen, pick the plan that's cheaper over one year.",
    foot: "The deceptive screen lists A by the week and B by the month with tax extra, making you do the math in your head (FTC price comparison prevention: different units, a per-payment price with no total). The honest screen shows totals in the same unit on the same row. The prices are made up for this dictionary's demo.",
  },
};

function PlanSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = PLAN_TEXT[locale];
  const won = tx.money;
  const [msg, setMsg] = useState("");
  const pick = (p: "A" | "B") => {
    const mine = p === "A" ? YEAR_A : YEAR_B;
    const other = p === "A" ? YEAR_B : YEAR_A;
    setMsg(tx.picked(p, won(YEAR_A), won(YEAR_B), mine < other ? null : won(mine - other)));
  };
  return (
    <Side honest={honest} locale={locale}>
      {honest ? (
        <table className="w-full text-left text-sm [&_td]:pr-2 [&_th]:pr-2 [&_td]:tabular-nums">
          <thead>
            <tr>
              <th scope="col" className="py-1 font-normal text-ink-muted">
                {tx.taxIn}
              </th>
              <th scope="col">A</th>
              <th scope="col">B</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className="py-1 font-normal">
                {tx.year}
              </th>
              <td>{won(YEAR_A)}</td>
              <td>{won(YEAR_B)}</td>
            </tr>
            <tr>
              <th scope="row" className="py-1 font-normal">
                {tx.perMonth}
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
            <br />{tx.weekly(won(WEEKLY))}
          </p>
          <p className="rounded-xl bg-plate p-2">
            <span className="font-bold">B</span>
            <br />{tx.monthly(won(MONTHLY))}
            <br />
            <span className="text-xs text-ink-muted">{tx.taxOut}</span>
          </p>
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={secondaryBtn} onClick={() => pick("A")}>
          {tx.pick("A")}
        </button>
        <button type="button" className={secondaryBtn} onClick={() => pick("B")}>
          {tx.pick("B")}
        </button>
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function ComparisonPrevention({ locale = "ko" }: { locale?: Locale }) {
  const tx = PLAN_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <PlanSide locale={locale} />
      <PlanSide honest locale={locale} />
    </Compare>
  );
}

/* ───────── 슬러지: 허용은 1번, 거부는 몇 번 ───────── */

const KINDS = ["분석", "광고", "맞춤 추천"];

const SLUDGE_TEXT = {
  ko: {
    kinds: KINDS,
    done: "쿠키 설정 끝 (체험)",
    intro: "더 나은 경험을 위해 쿠키를 써요.",
    allowed: (n: number) => `모두 허용했어요 — 누른 횟수 ${n}번`,
    allowAll: "모두 허용",
    rejected: (n: number) => `모두 거부했어요 — 누른 횟수 ${n}번 (허용도 1번)`,
    rejectAll: "모두 거부",
    settings: "설정",
    page: "쿠키 설정 ",
    cookie: " 쿠키",
    state: (on: boolean) => (on ? "켜짐" : "꺼짐"),
    saved: (c: number, left: string[]) =>
      `저장했어요 — 누른 횟수 ${c}번 (허용은 1번)${left.length ? ` · 켜진 채 남은 항목: ${left.join(", ")}` : " · 모두 거부됐어요"}`,
    save: "저장",
    next: "다음",
    task: "두 화면에서 각각 모든 쿠키(분석·광고·맞춤 추천)를 거부해 보세요. 누른 횟수를 셉니다.",
    foot: "속이는 화면은 허용은 1번인데 거부는 '설정'에 들어가 항목마다 끄고 넘겨야 해요 — NN/g가 슬러지의 예로 드는 쿠키 동의 창을 본뜬 이 사전의 체험이에요. 정직한 화면은 거부도 허용과 같은 1번이에요.",
  },
  en: {
    kinds: ["Analytics", "Advertising", "Personalization"],
    done: "Cookie settings done (demo)",
    intro: "We use cookies to give you a better experience.",
    allowed: (n: number) => `You allowed all — ${n} ${n === 1 ? "press" : "presses"}`,
    allowAll: "Allow all",
    rejected: (n: number) => `You rejected all — ${n} ${n === 1 ? "press" : "presses"} (allowing is 1 too)`,
    rejectAll: "Reject all",
    settings: "Settings",
    page: "Cookie settings ",
    cookie: " cookies",
    state: (on: boolean) => (on ? "On" : "Off"),
    saved: (c: number, left: string[]) =>
      `Saved — ${c} ${c === 1 ? "press" : "presses"} (allowing takes 1)${left.length ? ` · still on: ${left.join(", ")}` : " · all rejected"}`,
    save: "Save",
    next: "Next",
    task: "On each screen, try rejecting all cookies (analytics, advertising, personalization). It counts your presses.",
    foot: "On the deceptive screen, allowing takes 1 press, but rejecting means going into 'Settings' and turning off each item one by one — this dictionary's demo modeled on the cookie consent window NN/g gives as an example of sludge. On the honest screen, rejecting takes the same 1 press as allowing.",
  },
};

function SludgeSide({ honest, locale = "ko" }: { honest?: boolean; locale?: Locale }) {
  const tx = SLUDGE_TEXT[locale];
  const kinds = tx.kinds;
  const [step, setStep] = useState(-1); // -1 = 첫 화면, 0~2 = 항목별 화면, 3 = 끝
  const [on, setOn] = useState(kinds.map(() => true));
  const [n, setN] = useState(0);
  const [msg, setMsg] = useState("");
  const ref = useFocusOnChange(step);
  const tap = () => setN((c) => c + 1);
  const finish = (text: string) => {
    setStep(3);
    setMsg(text);
  };
  const left = kinds.filter((_, i) => on[i]);
  let body: ReactNode;
  if (step === 3) body = <p className="text-sm font-bold">{tx.done}</p>;
  else if (step === -1)
    body = (
      <>
        <p className="text-sm">{tx.intro}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" className={honest ? secondaryBtn : primaryBtn} onClick={() => finish(tx.allowed(n + 1))}>
            {tx.allowAll}
          </button>
          {honest ? (
            <button type="button" className={secondaryBtn} onClick={() => finish(tx.rejected(n + 1))}>
              {tx.rejectAll}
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
              {tx.settings}
            </button>
          )}
        </div>
      </>
    );
  else {
    const last = step === kinds.length - 1;
    body = (
      <>
        <p className="text-sm font-bold">
          {tx.page}{step + 1} / {kinds.length}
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
          {kinds[step]}{tx.cookie}<span aria-hidden="true">: {tx.state(on[step])}</span>
        </button>
        <button
          type="button"
          className={`${primaryBtn} mt-2 ml-2`}
          onClick={() => {
            const c = n + 1;
            setN(c);
            if (last) finish(tx.saved(c, left));
            else setStep(step + 1);
          }}
        >
          {last ? tx.save : tx.next}
        </button>
      </>
    );
  }
  return (
    <Side honest={honest} locale={locale}>
      <div ref={ref} tabIndex={-1}>
        {body}
      </div>
      <Live className="mt-2 font-semibold">{msg}</Live>
    </Side>
  );
}

export function Sludge({ locale = "ko" }: { locale?: Locale }) {
  const tx = SLUDGE_TEXT[locale];
  return (
    <Compare task={tx.task} foot={tx.foot} locale={locale}>
      <SludgeSide locale={locale} />
      <SludgeSide honest locale={locale} />
    </Compare>
  );
}
