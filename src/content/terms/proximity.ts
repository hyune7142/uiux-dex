import type { Term } from "../schema";

const term: Term = {
  slug: "proximity",
  nameKo: "근접성",
  nameEn: "Law of proximity",
  category: "ux-principles",
  subcategory: "gestalt",
  aliases: ["근접성", "근접성의 법칙", "근접성 원리", "근접의 법칙", "law of proximity", "principle of proximity", "proximity principle", "가까운 것끼리 묶인다", "여백으로 묶기"],
  tagline: "가까이 있는 것끼리 한 묶음으로 보인다",
  summary:
    "가까이 있는 요소들이 한 묶음으로 보이는 게슈탈트 원리. Laws of UX는 '가까이 있는 물체는 함께 묶이는 경향이 있다', NN/g는 '가까이 있는 항목은 같은 묶음의 일부로 — 비슷한 기능이나 성질을 나누는 것으로 — 지각되기 쉽다'고 정의한다. 게슈탈트 심리학자들이 처음 찾은 원리(유사성·폐쇄성과 함께) 중 하나다(NN/g).",
  usage: [
    "가장 중요한 묶음 원리 중 하나로, 색·모양의 유사성 같은 다른 단서를 이길 수 있다(NN/g — IxDF도 눈이 색보다 근접성을 앞세운다고 쓴다). 그래서 묶음은 먼저 여백의 크기로 만든다: 묶음 안은 좁게, 묶음 사이는 넓게.",
    "글과 폼에서도 같다. 문장은 여백으로 가른 문단으로, 제목은 이어지는 본문 쪽에 더 가깝게 둔다. 폼 칸 12개 한 덩어리보다 4개씩 3묶음이 덜 버겁게 보이고, 위에 붙은 라벨과 그 칸 사이는 다음 라벨 앞보다 좁게 둔다(NN/g).",
    "관련 없는 것을 붙이면 묻히고, 멀리 떨어뜨리면 놓친다: 폼의 '추가' 버튼이 '다음'·'임시 저장'·'취소' 사이에 섞인 화면, 주 버튼에서 멀리 떨어진 '건너뛰기' 링크를 사용자가 찾지 못했다(NN/g).",
    "반응형으로 바뀔 때 묶음이 깨지지 않는지 본다. 넓은 화면에서 나란하던 두 링크가 휴대폰에서 단이 쌓이며 멀어진 런던교통공사(TfL) 페이지의 예가 있다(NN/g). IxDF도 화면 크기와 기기가 바뀌어도 근접성이 유지되는지 확인하라고 쓴다.",
  ],
  confusables: [
    { slug: "gestalt-principles", diff: "게슈탈트 원리는 묶어 보는 원리들의 모음이고, 근접성은 그중 '가까이 있음'으로 묶는 하나다." },
    { slug: "common-region", diff: "공통 영역은 테두리·바탕 같은 경계로 묶고, 근접성은 거리만으로 묶는다. 경계는 근접성을 이길 수 있다(NN/g)." },
    { slug: "card-grid", diff: "카드 그리드는 카드를 격자로 늘어놓는 배치 방법이고, 근접성은 그 카드 사이 여백이 카드 하나하나를 따로 보이게 하는 원리다(The Decision Lab — 카드 사이 여백)." },
    { slug: "divider", diff: "구분선은 선을 그어 가르는 UI 부품이고, 근접성은 선 없이 여백의 크기만으로 가르는 원리다. 이 사전의 설명: 여백만으로 묶음이 보이면 선은 덧붙인 장식이 된다." },
    { slug: "whitespace", diff: "여백은 요소 사이의 빈 공간 자체이고, 근접성은 그 거리로 무리가 지어 보이는 지각 원리다 — 카본·플루언트: 공간이 늘수록 관계가 약해 보인다." },
  ],
  prompts: {
    ko: "주문서 폼에 근접성을 적용해 줘. 라벨과 입력칸 사이는 4px, 같은 묶음의 칸 사이는 16px, '배송 정보'와 '결제 정보' 묶음 사이는 48px로 띄워 줘. 묶음마다 fieldset과 legend를 쓰고, 묶음 사이에 구분선은 넣지 마.",
    en: "Apply the law of proximity to the order form: 4px between each label and its input, 16px between fields in the same group, and 48px between the 'Shipping' and 'Payment' groups. Wrap each group in a fieldset with a legend, and don't add divider lines between groups.",
    wrong: [
      { text: "모든 입력칸을 똑같이 16px씩 띄워 줘", why: "간격이 모두 같으면 묶음이 보이지 않는다. 묶음 안과 묶음 사이의 간격이 달라야 한다." },
      { text: "칸 묶음 사이에 줄을 그어 나눠 줘", slug: "divider", why: "구분선이 들어간다. 여백만으로 묶음이 보이면 선은 화면만 복잡하게 할 수 있다 — NN/g도 같은 이유로 불필요한 테두리를 빼라고 한다." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 지각 원리다. 화면에서는 gap·margin의 크기 차이로 나타난다: 묶음 안 간격 < 묶음 사이 간격.",
      "보이는 묶음은 구조로도 같게: fieldset/legend, 제목이 있는 section, 목록.",
    ],
    aria: ["보이는 묶음은 화면 낭독기에 전해지지 않으니 구조와 이름으로 같게 만든다(WCAG 1.3.1)."],
    keyboard: ["키 조작은 없다. 이 사전의 설명: Tab 순서가 한 묶음을 다 지난 뒤 다음 묶음으로 가게 한다."],
  },
  sources: [
    { title: "Laws of UX — Law of Proximity", url: "https://lawsofux.com/law-of-proximity/" },
    { title: "Nielsen Norman Group — Proximity Principle in Visual Design", url: "https://www.nngroup.com/articles/gestalt-proximity/" },
    { title: "Interaction Design Foundation — What is the Law of Proximity?", url: "https://ixdf.org/literature/topics/law-of-proximity" },
    { title: "The Decision Lab — Gestalt Principles", url: "https://thedecisionlab.com/reference-guide/psychology/gestalt-principles" },
    { title: "W3C — Understanding SC 1.3.1: Info and Relationships", url: "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html" },
    { title: "Atlassian Design — Spacing (Group by proximity)", url: "https://atlassian.design/foundations/spacing" },
    { title: "Carbon Design System — Spacing overview (Creating relationships)", url: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/" },
    { title: "Fluent 2 — Layout (Spacing and proximity)", url: "https://fluent2.microsoft.design/layout" },
  ],
};

export default term;
