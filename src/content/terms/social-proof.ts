import type { Term } from "../schema";

const term: Term = {
  slug: "social-proof",
  nameKo: "사회적 증거",
  nameEn: "Social proof",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["사회적 증거", "사회적 증명", "사회적 검증", "social proof", "밴드왜건 효과", "남들이 하니까 따라 하기", "후기", "리뷰", "가장 많이 고름"],
  tagline: "남들이 고른 것을 보고 따라 고른다",
  summary:
    "무엇이 옳은지 확실하지 않을 때 다른 사람들의 선택·행동을 보고 따라 하는 현상. 치알디니(Robert Cialdini, 1984)가 『설득의 심리학』에서 이름 붙였다. 골드스타인·치알디니·그리스케비시우스(Goldstein, Cialdini & Griskevicius, 2008)의 호텔 수건 실험이 대표적이다.",
  usage: [
    "원전 실험: 호텔 객실 안내문을 '환경을 지켜 주세요'에서 '이 호텔 손님 대부분이 수건을 다시 씁니다'로 바꾸자 수건 재사용이 35.1%에서 44.1%로 올랐다. '이 방에 묵은 손님들이'처럼 자기 상황과 가까운 집단일수록 더 잘 먹혔다(Goldstein 외, 2008).",
    "화면에서는 실제 후기·별점과 후기 수, '가장 많이 고름' 딱지, 고객사 로고, 사용자 수를 보여 준다. 별점은 평균과 함께 몇 명이 매겼는지도 보여 준다 — 매긴 사람 수를 모르면 평균을 믿지 않는 참가자가 많았다(Baymard, 상품 목록 연구).",
    "윤리적 사용 주의: 꾸며 낸 후기·사들인 별점·'방금 누가 샀어요' 가짜 알림은 속임수 설계이고, 미국 FTC는 2024년 가짜 후기를 금지하는 규칙을 냈다. 나쁜 후기만 숨기는 것도 같은 문제다.",
  ],
  confusables: [
    { slug: "scarcity-effect", diff: "희소성 효과는 '얼마 안 남았다'는 신호이고, 사회적 증거는 '많은 사람이 골랐다'는 신호다." },
    { slug: "badge", diff: "배지는 '베스트'·'인기' 같은 짧은 딱지를 붙이는 UI이고, 사회적 증거는 그 딱지가 남들의 선택을 알려 따라 고르게 만드는 원리다." },
    { slug: "testimonials", diff: "고객 후기 구역은 사회적 증거를 쓰는 화면 구역 하나다(ui-patterns.com·프라이머). 사회적 증거는 그 뒤의 원리다." },
    { slug: "authority-principle", diff: "권위 원리는 '전문가·권위자가 권했다'는 신호로 따르는 것이고, 사회적 증거는 '많은 사람이 골랐다'는 신호로 따르는 것이다. 둘 다 치알디니의 설득 여섯 원리에 든다(NN/g)." },
    { slug: "dark-pattern", diff: "다크 패턴은 사용자를 속이거나 몰아가는 설계이고, 사회적 증거는 그런 설계가 흔히 건드리는 경향이다. NN/g는 지인이 쓴다는 표시·후기가 진짜면 설득이고, 꾸미거나 나쁜 후기를 찾기 어렵게 숨기면 속임이라고 가른다." },
    { slug: "fake-social-proof", diff: "가짜 사회적 증거는 이 경향을 꾸민 활동 메시지·후기로 노리는 다크 패턴이다(deceptive.design, FTC 'Endorsements (aka Social Proof)')." },
    { slug: "logo-wall", diff: "로고 띠는 고객사 로고를 모아 사회적 증거를 주는 화면 구역이고(프라이머), 사회적 증거는 그 바탕의 심리 원리다." },
  ],
  prompts: {
    ko: "상품 카드에 사회적 증거를 정직하게 넣어 줘. 이름 아래에 별점 평균(소수점 한 자리)과 후기 수 '(후기 1,248개)'를 함께 보여 주고, 지난 30일 판매 1위 상품에만 '가장 많이 산 상품' 딱지를 달아 줘. 실제 데이터에서 계산하고 꾸며 낸 숫자는 쓰지 마.",
    en: "Add honest social proof to product cards: under the name show the average rating (one decimal) together with the review count '(1,248 reviews)', and tag only the top seller of the last 30 days with 'Most purchased'. Compute from real data — no fabricated numbers.",
    wrong: [
      { text: "'남은 수량 2개'로 서두르게 해 줘", slug: "scarcity-effect", why: "남은 양을 알리는 희소성 효과다. 사회적 증거는 다른 사람들의 선택을 보여 준다." },
      { text: "'방금 서울의 누군가 구매' 알림을 무작위로 띄워 줘", why: "꾸며 낸 사회적 증거는 속임수 설계이고 가짜 후기 규제 대상이 될 수 있다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 판단 현상이다. 화면에서는 별점·후기 수, 후기 목록, '가장 많이 고름' 딱지(배지), 사용자 수·고객사 로고로 나타난다.",
      "별점은 <meter>나 별 그림에 글자 값을 함께 둔다 — '5점 만점에 4.6점, 후기 1,248개'.",
    ],
    aria: [
      "별 그림만으로 점수를 전하지 않는다 — 별은 aria-hidden, 점수는 글자로 읽히게 한다.",
      "로고 모음에는 회사 이름을 alt로 주거나 묶음에 '고객사' 제목을 단다.",
    ],
    keyboard: ["키 조작은 없다. 후기 목록이 길면 '후기로 건너뛰기' 링크나 제목으로 이동할 수 있게 한다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Social Proof in the User Experience", url: "https://www.nngroup.com/articles/social-proof-ux/" },
    { title: "Baymard Institute — User Perception of Product Ratings", url: "https://baymard.com/research-articles/user-perception-of-product-ratings" },
    { title: "Goldstein, Cialdini & Griskevicius (2008) — A Room with a Viewpoint, Journal of Consumer Research 35", url: "https://econpapers.repec.org/RePEc:oup:jconrs:v:35:y:2008:i:3:p:472-482" },
    { title: "Mathur 외 (2019) — Dark Patterns at Scale (Princeton)", url: "https://webtransparency.cs.princeton.edu/dark-patterns/" },
  ],
};

export default term;
