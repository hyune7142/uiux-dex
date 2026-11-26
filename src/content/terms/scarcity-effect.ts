import type { Term } from "../schema";

const term: Term = {
  slug: "scarcity-effect",
  nameKo: "희소성 효과",
  nameEn: "Scarcity effect",
  category: "ux-principles",
  subcategory: "cognitive-bias",
  aliases: ["희소성 효과", "희소성 원리", "희소성의 법칙", "scarcity effect", "scarcity principle", "scarcity heuristic", "품절 임박", "한정 수량", "마감 임박", "쿠키 단지 실험"],
  tagline: "드물거나 곧 없어질 것을 더 가치 있게 본다",
  summary:
    "수가 적거나 곧 없어질 것 같은 물건·기회를 더 가치 있게 느끼는 현상. 워첼·리·아데월레(Worchel, Lee & Adewole, 1975)의 쿠키 단지 실험이 대표적이고, 치알디니(Robert Cialdini, 1984)가 『설득의 심리학』에서 설득의 여섯 원리 중 하나로 정리했다.",
  usage: [
    "원전 실험: 똑같은 쿠키를 10개 든 단지와 2개 든 단지에 담아 맛보게 하자 2개 단지의 쿠키를 더 먹고 싶고 더 값지다고 평가했다. 10개였다가 눈앞에서 2개로 줄어든 경우가 가장 높게 평가됐다(Worchel 외, 1975).",
    "화면에서는 사실인 재고·마감 정보만 알린다 — '이 옵션 재고 3개', '접수 오늘 18시 마감'. 사용자가 놓치면 실제로 손해 보는 정보라 알려 주는 편이 돕는 일이다.",
    "윤리적 사용 주의: 가짜 재고 숫자, 새로 고치면 다시 시작하는 카운트다운, '지금 12명이 보는 중' 같은 꾸며 낸 희소성은 속임수 설계다. 쇼핑몰 1만여 곳을 조사한 연구에서 이런 가짜 희소성·긴급성이 흔히 발견됐다(Mathur 외, 2019).",
  ],
  confusables: [
    { slug: "loss-aversion", diff: "손실 회피는 잃는 아픔을 더 크게 느끼는 것이고, 희소성 효과는 드문 것을 더 값지게 보는 것이다. '곧 사라져요'는 둘을 함께 건드린다." },
    { slug: "social-proof", diff: "사회적 증거는 '남들이 많이 고른다'는 신호로 따라가는 것이고, 희소성 효과는 '얼마 안 남았다'는 신호로 더 원하게 되는 것이다. '인기 많아 품절 임박'은 둘을 섞은 문구다." },
    { slug: "dark-pattern", diff: "다크 패턴은 사용자를 속이거나 몰아가는 설계이고, 희소성 효과는 그런 설계가 흔히 건드리는 판단 경향이다. NN/g는 남은 객실 수가 진짜면 설득, 꾸몄다면 속임이라고 가른다." },
    { slug: "fake-urgency", diff: "가짜 긴급성은 다시 시작하는 타이머처럼 없는 마감으로 이 경향을 건드리는 다크 패턴이다(deceptive.design·FTC Urgency)." },
    { slug: "fake-scarcity", diff: "가짜 희소성은 재고 부족·높은 수요를 꾸며 이 경향을 노리는 다크 패턴이다 — deceptive.design은 'scarcity cognitive bias'를 노린다고 쓴다." },
  ],
  prompts: {
    ko: "상품 상세에 재고 안내를 정직하게 넣어 줘. 실제 재고가 5개 이하일 때만 '남은 수량 3개'를 옵션 옆에 글자로 보여 주고, 마감이 있는 쿠폰에는 실제 종료 날짜·시각을 적어 줘. 꾸며 낸 숫자, 다시 시작하는 카운트다운, '지금 보는 사람 수'는 쓰지 마.",
    en: "Add honest stock information to the product page: show 'Only 3 left' next to the option only when real stock is 5 or fewer, and show the real end date and time on expiring coupons. No fabricated numbers, resetting countdowns or 'people viewing now' counters.",
    wrong: [
      { text: "몇 명이 샀는지 보여 줘서 믿게 해 줘", slug: "social-proof", why: "남들의 선택을 보여 주는 사회적 증거다. 희소성은 남은 양·남은 시간을 알린다." },
      { text: "타이머를 계속 10분으로 다시 돌려 줘", why: "가짜 긴급성 속임수 설계다. 소비자 보호 법규에도 걸릴 수 있다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 판단 현상이다. 화면에서는 남은 수량 글자, 마감 날짜(<time datetime>), 재고 딱지로 나타난다.",
      "카운트다운을 쓴다면 실제 종료 시각에서 계산하고, 새로 고쳐도 같은 시각을 가리키게 한다.",
    ],
    aria: [
      "1초마다 바뀌는 카운트다운을 aria-live로 읽히게 하지 않는다 — 화면 낭독기가 끝없이 말한다. 종료 시각을 글로 한 번 알린다.",
      "시간 압박은 WCAG 2.2.1(시간 조절)에 맞게 — 사용자가 입력하는 중에 시간이 다 돼 잃는 일이 없게 한다.",
    ],
    keyboard: ["키 조작은 없다. 마감 안내 때문에 결제 흐름의 초점이 튀거나 창이 끼어들지 않게 한다."],
  },
  sources: [
    { title: "Worchel, Lee & Adewole (1975) — Effects of Supply and Demand on Ratings of Object Value, JPSP 32", url: "https://uni-muenster.de/imperia/md/content/psyifp/aeechterhoff/vorlesungkommunikation/worchelleeeta_suppdemanobjval_jpsp1975.pdf" },
    { title: "Mathur 외 (2019) — Dark Patterns at Scale: Findings from a Crawl of 11K Shopping Websites (Princeton)", url: "https://webtransparency.cs.princeton.edu/dark-patterns/" },
    { title: "W3C — Understanding SC 2.2.1: Timing Adjustable", url: "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html" },
  ],
};

export default term;
