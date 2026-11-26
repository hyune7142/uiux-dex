import type { Term } from "../schema";

const term: Term = {
  slug: "pricing-table",
  nameKo: "가격표",
  nameEn: "Pricing table / Plan matrix",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["가격표", "요금제 표", "요금제 비교", "요금제 선택", "플랜 비교", "가격 페이지", "요금 안내", "pricing table", "pricing page", "plan matrix", "plan selector", "subscription plans", "plan comparison"],
  tagline: "요금제마다 값과 기능을 나란히 놓고 하나를 고르게 하는 구역",
  summary:
    "한 제품의 여러 요금제(무료·팀·기업 등)를 나란히 놓고, 값이 오를수록 기능이 어떻게 달라지는지 보여 주며 하나를 고르게 하는 구역. ui-patterns.com(Pricing table)은 사용자가 어떤 요금제가 있고 어떻게 다른지 한눈에 보려 할 때, 고를 버전이 둘 이상일 때 쓰고, 한 번에 여러 제품을 살 수 있을 때는 쓰지 말라고 한다. 값과 기능을 줄 맞춰 비교하게 하고, 무료 요금제 방식·환불 보장·청구 방법 같은 자주 묻는 질문을 표 바로 아래 두는 경우가 많으며, 표가 길면 위쪽 가격이 아래에서 안 보이므로 가격을 위아래 모두 두거나 표를 짧게 하라고 한다. 베이마드(Plan Matrix — 다른 이름 Pricing Page·Subscription Plans·Plan Selector·Plan Options)는 이 화면이 구독을 고민하는 사용자의 주요 목적지로 요금제 값과 기능을 나란히 비교하게 해 준다고 하고, 꼭 필요한 기능을 빨리 찾지 못한 사용자는 어느 요금제에도 없다고 여겨 서비스를 후보에서 빼기 쉽다고 한다.",
  usage: [
    "고를 요금제가 둘 이상이고 하나만 고를 때(ui-patterns.com). 여러 상품을 한꺼번에 담는 곳에는 쓰지 않는다.",
    "사용자가 찾는 기능이 어느 요금제에 있는지 빨리 보이게 한다(베이마드). 표가 길면 가격을 위아래 모두에(ui-patterns.com).",
    "ui-patterns.com은 가운데 요금제를 더해 비싼 쪽으로 미는 방법(골디락스 효과)을 '심리 편향을 이용해 더 큰 이익 쪽을 고르게 조작하는 방법'이라고도 적는다.",
  ],
  confusables: [
    { slug: "comparison-table", diff: "비교표는 여러 상품(또는 서비스)의 속성을 칸·줄로 견주는 표다(닐슨 노먼 그룹). 가격표는 한 제품의 요금제를 값 중심으로 나란히 놓고 하나를 골라 가입하게 하는 구역이다. 닐슨 노먼 그룹은 미리 고른 고정 비교표가 멤버십 등급·가격 패키지에 잘 맞는다고 해 둘이 겹치기도 한다." },
    { slug: "card-grid", diff: "카드 그리드는 같은 크기 카드를 격자로 반복해 늘어놓는 배치다. 가격표도 요금제를 카드 모양으로 나란히 두는 일이 많지만, 목적은 값과 기능을 줄 맞춰 비교하게 하는 것이다(ui-patterns.com)." },
    { slug: "hidden-costs", diff: "숨은 비용은 필수 비용을 뺀 일부 금액만 먼저 보여 주고 나중에 붙이는 다크 패턴이다 — FTC는 drip pricing(순차 공개 가격)이 가격 비교를 방해한다고 쓴다. 가격표에는 꼭 내야 할 총액을 적는다." },
    { slug: "comparison-prevention", diff: "비교 방해는 요금제마다 단위·세금 포함 여부를 달리하거나 싼 요금제를 숨겨 견주기 어렵게 하는 다크 패턴이다(FTC Price Comparison Prevention, deceptive.design T-Mobile 예)." },
  ],
  prompts: {
    ko: "서비스 가격 구역을 가격표로 만들어 줘. 무료·팀·기업 세 요금제를 나란히 두고 칸마다 이름(h3)·월 가격·한 줄 설명·포함 기능 목록·'팀으로 시작' 같은 버튼. 월/연 결제는 라디오 두 개(fieldset·legend)로 바꾸고, 바꾸면 가격만 바뀌며 화면 낭독기로 알려. 추천 요금제는 '추천' 글자 배지로(색만으로 구분 금지), 없는 기능은 ✕ 대신 '없음' 글자로. 좁은 화면에서는 한 단으로 쌓아.",
    en: "Build the pricing section as a pricing table: Free, Team and Enterprise plans side by side, each with a name (h3), monthly price, one-line description, feature list and a button such as 'Start with Team'. Switch monthly/yearly billing with two radio buttons (fieldset + legend); switching only changes the prices and is announced. Mark the recommended plan with a text badge 'Recommended' (not color alone) and write 'Not included' instead of ✕. Stack into one column on narrow screens.",
    wrong: [
      { text: "상품 세 개 스펙 비교하는 표 만들어 줘", slug: "comparison-table", why: "상품 속성을 견주는 비교표가 나온다. 한 서비스의 요금제를 골라 가입하게 하려면 '가격표(요금제)'라고 말한다." },
      { text: "가격 카드 여러 개 격자로 깔아 줘", slug: "card-grid", why: "같은 모양 카드 격자만 나와 줄 맞춘 기능 비교·추천 표시·결제 주기 전환이 빠진다." },
    ],
  },
  anatomy: {
    markup: ["<section aria-labelledby> → 결제 주기 <fieldset>(라디오 둘) → 요금제마다 <li>: 이름 <h3> → 가격 → 설명 → 기능 <ul> → 버튼(이 사전의 체험)."],
    aria: [
      "이 사전의 체험: 추천 요금제는 '추천' 글자로 알리고(색만으로 알리지 않음), 결제 주기를 바꾸면 role=\"status\"로 알린다.",
      "이 사전의 체험: 버튼 이름에 요금제를 넣어('팀으로 시작') 버튼만 훑어도 구분되게 한다.",
    ],
    keyboard: ["Tab으로 결제 주기 라디오(←/→로 바꿈) → 요금제 버튼 순서."],
  },
  sources: [
    { title: "UI-Patterns.com — Pricing table", url: "https://ui-patterns.com/patterns/PricingTable" },
    { title: "Baymard Institute — Plan Matrix design examples", url: "https://baymard.com/ecommerce-design-examples/plan-matrix" },
  ],
};

export default term;
