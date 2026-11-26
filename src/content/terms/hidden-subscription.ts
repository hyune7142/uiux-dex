import type { Term } from "../schema";

const term: Term = {
  slug: "hidden-subscription",
  nameKo: "숨은 구독",
  nameEn: "Hidden subscription",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["숨은 구독", "몰래 구독", "숨은 자동 결제", "hidden subscription", "forced continuity", "negative option marketing"],
  tagline: "무료 체험인 줄 알았는데 매달 결제된다",
  summary:
    "분명한 안내나 명시적 동의 없이, 사용자도 모르게 정기 구독·반복 결제에 들게 하는 다크 패턴(deceptive.design). 한 번 사는 줄 알았는데 숨은 약관 조항으로 정기 구독에 가입되고, 가입 뒤에는 반복 결제를 알리는 메일·알림도 보내지 않아 결제가 오래 이어지게 한다. 대개 해지 방해와 짝을 이룬다. FTC 부록 A는 'Hidden Subscription or Forced Continuity'라고 부른다.",
  usage: [
    "FTC 부록 A의 두 갈래: 무료 체험을 주고 체험이 끝나면, 따로 해지하지 않은 사람에게 예고 없이 자동으로 정기 요금을 청구한다. 또는 작은 일회성 요금으로 팔고는 동의 없이 구독·정기 구매에 자동 가입시킨다.",
    "FTC 본문의 실험(워크숍 발표): 한쪽은 '1개월 무료 뒤 매달 요금'을 분명히 알렸고, 다른 쪽은 '약관이 적용된다'고만 하고 자동 월 청구는 페이지 아래 작은 회색 글자로만 적었다. 숨긴 쪽에서 무료 체험을 받아들인 사람이 두 배가 넘었다.",
    "FTC 본문: 미국 ROSCA는 인터넷 정기 결제(negative option) 판매가 ① 결제 정보를 받기 전에 중요한 거래 조건을 모두 분명하고 눈에 띄게 알리고 ② 청구 전에 소비자의 명시적·충분히 알린 동의를 받고 ③ 반복 청구를 멈출 간단한 방법을 줄 때만 허용한다.",
    "deceptive.design의 예: 피그마에서 공유 창의 '편집 가능'을 고르면 받는 사람의 월 구독이 새로 생겨 초대한 사람의 카드로 자동 결제됐고, 화면 어디에도 그 비용이 적혀 있지 않았다. 참고 이름: Forced continuity(Brignull, 2010), negative option marketing(FTC, 2009).",
    "정직한 대안: 체험 시작 버튼 바로 옆에 '체험이 끝나면 언제부터 얼마가 매달 결제되는지'를 본문 크기로 적고, 자동 갱신은 켜고 끄는 설정으로 보이게 둔다. 결제 전에 알림을 보낸다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 숨은 구독은 그중 모르게 정기 결제에 들게 하는 유형이다." },
    { slug: "hard-to-cancel", diff: "숨은 구독은 모르게 '들어가게' 하는 것이고, 해지 방해는 나가려 할 때 '못 나가게' 하는 것이다. deceptive.design은 둘이 대개 짝을 이룬다고 쓴다." },
    { slug: "toggle", diff: "토글은 설정 하나를 바로 켜고 끄는 부품이다. 자동 갱신을 토글로 보이게 두고 금액·날짜를 옆에 적으면 숨기지 않은 것이고, 약관 속에만 적어 켜 두면 숨은 구독이 된다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "무료 체험 시작 화면을 정직하게 바꿔 줘. 시작 버튼 바로 위에 '7일 무료, 이후 매달 9,900원 자동 결제(언제든 해지)'를 본문 크기로 적고, 첫 결제일을 날짜로 보여 줘. 자동 갱신은 설정의 토글로 끌 수 있게 하고, 첫 결제 3일 전에 알림을 보내.",
    en: "Make the free-trial start screen honest: right above the start button, state in body-size text '7 days free, then 9,900 KRW charged monthly (cancel anytime)' and show the first billing date. Let people turn auto-renew off with a toggle in Settings, and send a reminder 3 days before the first charge.",
    wrong: [
      { text: "자동 결제 안내는 약관 링크 안에만 넣어 줘", why: "FTC 본문의 실험처럼 자동 청구를 작은 글자나 약관 속에만 두면 모르고 받아들이는 사람이 크게 는다 — 숨은 구독의 전형이다." },
      { text: "해지는 고객센터 전화로만 받아 줘", slug: "hard-to-cancel", why: "나가는 길을 막는 해지 방해다. 숨은 구독과 대개 짝을 이룬다." },
    ],
  },
  anatomy: {
    markup: ["반복 결제 조건(금액·주기·첫 결제일)은 시작 버튼과 같은 화면의 본문에 둔다. 자동 갱신은 role=\"switch\" 토글이나 체크박스로 상태를 보여 준다 — 이 사전의 설명."],
    aria: ["결제 조건 문장을 시작 버튼의 aria-describedby로 이어 버튼의 설명이 되게 한다 — 이 사전의 설명."],
    keyboard: ["자동 갱신 토글과 해지 버튼 모두 Tab으로 닿고 Space·Enter로 바뀐다."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Hidden subscription", url: "https://www.deceptive.design/types/hidden-subscription" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (Hidden Subscription or Forced Continuity, ROSCA)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "FTC — Bringing Dark Patterns to Light (보고서 쪽, 2022년 9월)", url: "https://www.ftc.gov/reports/bringing-dark-patterns-light" },
  ],
};

export default term;
