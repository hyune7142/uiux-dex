import type { Term } from "../schema";

const term: Term = {
  slug: "selective-attention",
  nameKo: "선택적 주의",
  nameEn: "Selective attention",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["선택적 주의", "selective attention", "선택적 주의 이론", "selective attention theory"],
  tagline: "목표와 관련된 것만 보고 나머지는 걸러 낸다",
  summary:
    "주변의 자극 가운데 일부 — 보통 자기 목표와 관련된 것 — 에만 주의를 모으는 과정(Laws of UX, NN/g). NN/g는 그래서 사용자가 화면에 버젓이 있는 것도 보지 못한다고 쓴다 — 관심의 초점 밖은 지나친다. 이론은 20세기 중반에 자리 잡았다: 체리(Cherry, 1953)의 칵테일 파티 현상 연구, 브로드벤트(Broadbent, 1958)의 여과기 이론, 트리스먼(Treisman, 1960)의 약화 모델, 도이치·도이치(Deutsch & Deutsch, 1963)의 후기 선택 이론(Laws of UX).",
  usage: [
    "NN/g 사용성 시험 예: 회사 연혁 팝업에서 '영국 진출 연도'를 찾던 사용자는 왼쪽 위에 큰 글씨로 있던 '2000'을 보지 못하고 본문을 끝까지 읽은 뒤에야 찾았다. 해결은 관련 정보를 가까이 두는 것 — 사용자가 보고 있을 곳 안에 답을 둔다. 화면 확대기를 쓰는 저시력 사용자에게도 한곳에 모인 정보가 낫다(NN/g).",
    "사람은 지금 할 일과 관련 없는 정보를 걸러 낸다. 그래서 설계자는 주의를 이끌고, 버겁거나 산만하지 않게 하고, 필요한 정보·행동을 찾도록 도와야 한다(Laws of UX). 모든 자극에 주의를 기울이면 아무 일도 못 하니 걸러 내기는 생존 본능에 가깝다(NN/g).",
    "만든 사람은 무엇이 중요한지 알아서 그곳에 눈이 가지만, 사용자는 아니다(NN/g). 이 사전의 설명: 그래서 놓침은 만든 사람의 검토보다 사용성 시험에서 드러난다.",
    "선택적 주의의 대표 예로 배너 맹시와 변화 맹시가 있다(Laws of UX).",
  ],
  confusables: [
    { slug: "banner-blindness", diff: "배너 맹시는 광고처럼 보이는 것을 건너뛰는 구체적 현상이고, 선택적 주의는 목표와 관련된 것만 골라 보는 일반 과정이다. 배너 맹시는 선택적 주의의 한 예다(NN/g, Laws of UX)." },
    { slug: "change-blindness", diff: "변화 맹시는 주의 밖에서 일어난 변화를 놓치는 현상이고, 선택적 주의는 주의를 어디에 쓰느냐의 과정 자체다. Laws of UX는 변화 맹시를 선택적 주의의 예로 든다." },
    { slug: "inattentional-blindness", diff: "무주의 맹시는 주의가 다른 데 쏠려 예상 못 한 것을 못 보는 결과이고, 선택적 주의는 그 원인이 되는 '골라 보기' 과정이다. 이 사전의 설명: 골라 보는 만큼 놓치는 것도 생긴다." },
    { slug: "von-restorff-effect", diff: "폰 레스토프 효과는 여럿 중 하나만 다른 것이 기억에 남는 현상이고, 선택적 주의는 목표에 맞는 것만 보는 과정이다. Laws of UX는 둘을 가까운 개념으로 묶는다." },
  ],
  prompts: {
    ko: "주문 내역 팝업을 선택적 주의에 맞게 고쳐 줘. 사용자가 찾는 '배송 예정일'은 제목 바로 아래 첫 줄에 '배송 예정일: 11월 28일(목)'처럼 이름과 함께 두고, 따로 떨어진 귀퉁이에만 크게 써 두지 마. 관련 정보(주문 번호·배송지)는 그 아래에 붙여 묶어 줘.",
    en: "Rework the order-details popup for selective attention: put the 'Estimated delivery' the user is looking for on the first line right under the title, labeled ('Estimated delivery: Thu, Nov 28'), instead of only in a large isolated corner. Group the related info (order number, address) right below it.",
    wrong: [
      { text: "중요한 정보니까 귀퉁이에 아주 크게 써 줘", why: "크게 써도 사용자가 보고 있는 곳 밖이면 놓친다 — NN/g 예에서 큰 연도를 지나쳤다. 답은 시선이 가는 흐름 안에 둔다." },
      { text: "안내 문구를 광고 배너처럼 눈에 띄게 꾸며 줘", slug: "banner-blindness", why: "광고처럼 보이면 오히려 건너뛴다(배너 맹시)." },
    ],
  },
  anatomy: {
    markup: ["UI 구성 요소가 아니라 주의의 원리다. 화면에서는 관련 정보 가까이 두기, 목표 흐름 안에 답 두기, 산만한 요소 줄이기로 나타난다."],
    aria: ["보이는 위치를 바꾸면 읽는 순서도 같이 — 답이 되는 정보는 제목 바로 뒤 DOM 순서에 둔다(WCAG 1.3.2 의미 있는 순서)."],
    keyboard: ["키 조작은 없다."],
  },
  sources: [
    { title: "Laws of UX — Selective Attention", url: "https://lawsofux.com/selective-attention/" },
    { title: "Nielsen Norman Group — Tunnel Vision and Selective Attention", url: "https://www.nngroup.com/articles/tunnel-vision-and-selective-attention/" },
    { title: "Nielsen Norman Group — Banner Blindness Revisited", url: "https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/" },
    { title: "W3C — Understanding SC 1.3.2: Meaningful Sequence", url: "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html" },
  ],
};

export default term;
