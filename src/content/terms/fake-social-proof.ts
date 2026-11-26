import type { Term } from "../schema";

const term: Term = {
  slug: "fake-social-proof",
  nameKo: "가짜 사회적 증거",
  nameEn: "Fake social proof",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["가짜 사회적 증거", "가짜 활동 메시지", "fake social proof", "activity message", "false activity messages", "deceptive consumer testimonials"],
  tagline: "꾸민 구매 소식·추천 글로 인기 있어 보이게 한다",
  summary:
    "가짜 리뷰·추천 글·활동 메시지를 보여 줘 상품이 실제보다 인기 있고 믿을 만하다고 믿게 하는 다크 패턴(deceptive.design). 남들의 행동을 따르는 사회적 증거 편향을 노린다 — 따라 하면 스스로 꼼꼼히 따져 보는 수고를 덜 수 있기 때문이다. FTC 부록 A는 'Endorsements (aka Social Proof)' 아래에 'False Activity Messages'(사이트에서 남들의 활동이나 상품에 대한 관심을 거짓으로 주장)와 'Deceptive Consumer Testimonials'(가짜 고객 추천을 쓰거나, 대가를 받았다·회사와 관계가 있다·흔한 경험이 아니다 같은 중요한 사실을 밝히지 않음)를 둔다.",
  usage: [
    "FTC 부록 A의 예: '지금 다른 24명이 이 상품을 보고 있어요'(False Activity Messages). 같은 묶음에 유명인 추천을 꾸미거나 대가를 밝히지 않는 'Deceptive Celebrity Endorsements'도 있다.",
    "deceptive.design의 예: 쇼핑몰 플러그인 'Sales Pop'은 '고객 9명이 x와 y를 함께 샀어요', '샌프란시스코의 ○○님이 4분 전에 x를 샀어요' 같은 활동 메시지를 화면 위에 띄웠고, 설명서에서 지역과 '몇 분 전'을 무작위로 만들어 내는 설정을 안내했다.",
    "deceptive.design의 참고 이름: Activity Message, Testimonials(Mathur 외, 2019).",
    "설득과의 경계(NN/g): 지인이 쓴다는 표시나 후기가 진짜면 설득이다. 부킹닷컴은 좋은 평만 위에 띄우고 나쁜 평은 '더 보기'를 눌러야 보이게 해, 진짜 후기로도 가벼운 속임이 될 수 있음을 보여 준다.",
    "정직한 대안: 활동·구매 수는 실제 주문 기록에서 세고 기간을 함께 적는다. 후기는 낮은 별점도 같은 길로 볼 수 있게 하고, 대가를 받은 후기는 그렇다고 밝힌다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 가짜 사회적 증거는 그중 남들의 구매·추천을 꾸미는 유형이다." },
    { slug: "social-proof", diff: "사회적 증거는 남들의 선택을 보고 따라 고르는 경향이다. 가짜 사회적 증거는 그 경향을 꾸민 활동 메시지·후기로 노리는 다크 패턴이다(deceptive.design·FTC Endorsements)." },
    { slug: "testimonials", diff: "고객 후기 구역은 실제 고객의 말을 보여 주는 화면 구역이다. 후기를 지어내거나 대가를 받은 사실을 숨기면 FTC가 말하는 Deceptive Consumer Testimonials가 된다." },
    { slug: "star-rating", diff: "별점은 점수를 매기거나 보여 주는 UI다. 나쁜 평을 찾기 어렵게 숨기면 NN/g는 가벼운 속임(some mild deception)으로 본다(부킹닷컴 예) — 별점 UI 자체는 다크 패턴이 아니다." },
    { slug: "fake-scarcity", diff: "가짜 희소성은 재고·수요를 꾸며 서두르게 하고, 가짜 사회적 증거는 남들의 활동을 꾸며 믿게 한다. FTC는 '24명이 보는 중'을 활동 메시지로, '20명이 장바구니에 담음'을 높은 수요로 나눠 든다." },
  ],
  prompts: {
    ko: "상품 페이지의 '최근 구매' 표시를 정직하게 바꿔 줘. 실제 주문 기록에서 '최근 7일 구매 23건'처럼 기간과 함께 세어 보여 주고, 무작위 이름·지역·시간을 만드는 팝업은 빼. 후기 목록에는 별점별로 거르는 필터를 두고 1점 후기도 같은 화면에서 볼 수 있게 해.",
    en: "Make the 'recent purchases' indicator honest: count real orders with a time window (e.g. '23 purchases in the last 7 days') and drop the pop-ups that invent random names, places and times. Add a star filter to the review list so 1-star reviews are reachable on the same screen.",
    wrong: [
      { text: "'○○님이 3분 전에 샀어요' 팝업을 무작위로 계속 띄워 줘", why: "deceptive.design이 드는 Sales Pop 예 그대로 — 무작위로 만든 활동 메시지다." },
      { text: "실제 고객 후기 세 개를 이름과 함께 보여 줘", slug: "testimonials", why: "진짜 후기를 보여 주는 고객 후기 구역이다. 꾸미거나 대가를 숨기지 않으면 가짜 사회적 증거가 아니다." },
    ],
  },
  anatomy: {
    markup: ["구매 수·후기 수 옆에 기간과 출처(주문 기록·구매 확인 후기)를 짧게 적는다 — 이 사전의 설명."],
    aria: ["화면 위로 떠오르는 활동 메시지를 aria-live로 거듭 읽히게 하지 않는다 — 이 사전의 설명."],
    keyboard: ["후기 별점 필터는 Tab으로 닿고 Enter·Space로 바뀌어야 한다 — 이 사전의 설명."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Fake social proof", url: "https://www.deceptive.design/types/fake-social-proof" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (False Activity Messages, Deceptive Consumer Testimonials)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (persuasive vs deceptive)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
  ],
};

export default term;
