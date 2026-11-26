import type { Term } from "../schema";

const term: Term = {
  slug: "fake-scarcity",
  nameKo: "가짜 희소성",
  nameEn: "Fake scarcity",
  category: "ux-principles",
  subcategory: "deceptive-pattern",
  aliases: ["가짜 희소성", "거짓 재고 부족", "가짜 재고 표시", "fake scarcity", "low stock message", "high demand message", "false low stock message", "false high demand message"],
  tagline: "넉넉한데 '얼마 안 남았다'고 말한다",
  summary:
    "남은 수량이 적거나 찾는 사람이 많다는 가짜 표시로 행동을 서두르게 하는 다크 패턴(deceptive.design). 재고가 적다·수요가 많다는 오해를 부르는 문구로 놓칠까 하는 두려움을 일으키고, 드물어 보이는 것을 더 값지게 보는 희소성 편향을 노려 선택지를 충분히 따져 보기 전에 사게 만든다. FTC 부록 A는 'Scarcity' 아래에 'False Low Stock Message'(재고가 적지 않은데 적다고 말함)와 'False High Demand Message'(수요가 높지 않은데 높다고 말함)를 둔다.",
  usage: [
    "FTC 부록 A의 예: '재고 1개 남음 — 서둘러 주문하세요'(False Low Stock Message), '다른 쇼핑객 20명이 이 상품을 장바구니에 담았어요'(False High Demand Message). FTC 본문은 실제로는 재고가 넉넉한데 거의 다 팔렸다고 하는 주장을 워크숍 패널이 논의했다고 쓴다.",
    "deceptive.design의 예: 쇼핑몰 앱 'Sales & Stock Counter'는 가게 주인이 가짜 재고 부족 표시와 가짜 판매 수를 쉽게 띄우게 했고, 홍보 자료에 그 방법을 안내했다.",
    "deceptive.design의 참고 이름: High demand message, low stock message(Mathur 외, 2019).",
    "설득과의 경계(NN/g): 부킹닷컴의 남은 객실 수처럼 숫자가 진짜이고 수상한 방식(객실을 조금씩 나눠 풀기 등)을 쓰지 않았다면 속임이 아니라 설득이다.",
    "정직한 대안: 재고 표시는 실제 재고 수에서 가져오고, 수가 넉넉하면 '재고 있음'처럼 압박하지 않는 말로 둔다 — 이 사전의 설명.",
  ],
  confusables: [
    { slug: "dark-pattern", diff: "다크 패턴은 속이는 설계 전체이고, 가짜 희소성은 그중 재고·수요를 꾸며 서두르게 하는 유형이다." },
    { slug: "scarcity-effect", diff: "희소성 효과는 드문 것을 더 값지게 보는 판단 경향이다. 가짜 희소성은 그 경향을 꾸민 재고·수요 표시로 노리는 다크 패턴이다 — deceptive.design은 'scarcity cognitive bias'를 노린다고 쓴다." },
    { slug: "badge", diff: "배지는 상태를 알리는 작은 딱지다. '품절 임박'·'1개 남음' 딱지가 실제 재고와 다르면 가짜 희소성이 된다 — 이 사전의 설명." },
    { slug: "fake-urgency", diff: "가짜 긴급성은 '곧 끝난다'(시간)를 꾸미고, 가짜 희소성은 '얼마 안 남았다'(재고·수요)를 꾸민다. FTC는 Urgency와 Scarcity로 따로 묶는다." },
    { slug: "fake-social-proof", diff: "가짜 사회적 증거는 남들의 활동('지금 24명이 보는 중')을 꾸미는 것이다. FTC는 '20명이 장바구니에 담았어요'를 수요를 꾸미는 False High Demand(희소성)로, '24명이 보고 있어요'를 False Activity Messages(사회적 증거)로 나눠 든다." },
  ],
  prompts: {
    ko: "상품 상세의 재고 표시를 정직하게 만들어 줘. 재고 수는 재고 시스템의 실제 값으로 보여 주고, 5개 이하일 때만 '5개 남음'처럼 수를 적어. 그 위로는 '재고 있음'만. 가짜 숫자나 무작위로 줄어드는 재고는 넣지 마.",
    en: "Make the product page's stock indicator honest: read the real count from inventory, show the number only when 5 or fewer remain ('5 left'), and otherwise just 'In stock'. No made-up numbers or randomly decreasing stock.",
    wrong: [
      { text: "재고랑 상관없이 늘 '2개 남음'으로 띄워 줘", why: "FTC 부록 A가 False Low Stock Message로 정의하는 '재고가 적지 않은데 적다고 말하기'다." },
      { text: "'남은 객실 2개' 표시 넣어 줘", slug: "scarcity-effect", why: "실제 남은 수라면 희소성 효과를 쓰는 설득이다(NN/g). 숫자를 꾸밀 때 가짜 희소성이 된다." },
    ],
  },
  anatomy: {
    markup: ["재고 표시는 상품 이름·가격 가까이 짧은 글로 둔다. 실제 값이 없으면 표시하지 않는다 — 이 사전의 설명."],
    aria: ["재고 문구는 보이는 글 그대로 읽히게 두고, 바뀔 때마다 role=\"alert\"로 끼어들지 않는다 — 이 사전의 설명."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Deceptive Patterns (deceptive.design) — Fake scarcity", url: "https://www.deceptive.design/types/fake-scarcity" },
    { title: "FTC Staff Report (2022) — Bringing Dark Patterns to Light (False Low Stock Message, False High Demand Message)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/P214800%20Dark%20Patterns%20Report%209.14.2022%20-%20FINAL.pdf" },
    { title: "Nielsen Norman Group — Deceptive Patterns in UX (persuasive vs deceptive)", url: "https://www.nngroup.com/articles/deceptive-patterns/" },
  ],
};

export default term;
