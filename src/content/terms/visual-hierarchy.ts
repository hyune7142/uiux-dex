import type { Term } from "../schema";

const term: Term = {
  slug: "visual-hierarchy",
  nameKo: "시각적 위계",
  nameEn: "Visual hierarchy",
  category: "ux-principles",
  subcategory: "attention",
  aliases: ["시각적 위계", "시각 위계", "visual hierarchy"],
  tagline: "중요한 것부터 읽히게 크기·대비·묶음으로 순서를 짠다",
  summary:
    "화면 요소를 배치해 눈이 의도한 중요도 순서대로 읽게 하는 것. NN/g는 '디자인 요소를 조직해 눈이 의도한 중요도 순서로 각 요소를 소비하도록 이끄는 것', IxDF는 '사람들이 화면·페이지에서 중요도 순서를 바로 알아보도록 요소를 배치하는 원리'라고 정의한다. NN/g는 만드는 수단으로 색과 대비, 크기(scale), 묶음 세 가지를 든다.",
  usage: [
    "색·대비: 위계를 만드는 것은 색 자체가 아니라 주변·바탕과의 명도·채도 대비다. 밝은 색은 중요한 것에, 덜 진한 색은 덜 중요한 것에 쓰고 빨강 같은 따뜻한 밝은 색은 경고·오류에 남겨 둔다. 굵기·기울임 같은 글자 대비도 쓴다. 색만으로 위계를 전하지 않는다(NN/g).",
    "크기: 큰 것이 먼저 눈에 띈다. NN/g는 크기를 작게·중간·크게 셋 이하로(웹 예: 본문 14~16px, 소제목 18~22px, 제목은 32px까지), 크게 만드는 요소는 둘 이하로 두라고 권한다. 대비 변화도 복잡한 디자인에서 셋 이하 — 모두 강조하면 아무것도 튀지 않는다(NN/g).",
    "묶음: 여백(근접성)으로 묶고, 그것으로 모자라면 테두리·바탕(공통 영역)을 더한다. 둘레에 여백이 많은 요소는 한 묶음으로 보여 더 주목받는다(NN/g).",
    "점검법: 눈을 가늘게 뜨거나 화면을 흐리게(NN/g 예: 5·10·20px) 해 보면 무엇이 강조되는지 드러난다. 틀만이 아니라 실제로 채울 내용(색이 강한 사진 등)도 위계를 바꾼다(NN/g). IxDF는 서구권 사람이 F 패턴이나 Z 패턴으로 훑는다며 핵심을 그 경로에 두라고 쓴다.",
  ],
  confusables: [
    { slug: "preattentive-attributes", diff: "전주의 시각 속성은 찾아보기 전에 지각되는 색·크기·위치 같은 재료이고, 시각적 위계는 그 재료로 여러 요소의 읽는 순서를 짜는 배치다. 이 사전의 설명." },
    { slug: "f-pattern", diff: "F 패턴은 사람들이 글이 많은 화면을 훑는 시선 경로(NN/g는 피해야 할 결과로 본다)이고, 시각적 위계는 설계자가 크기·대비·묶음으로 읽는 순서를 정하는 것이다. IxDF는 F·Z 경로에 핵심을 두라고 쓴다." },
    { slug: "button", diff: "버튼은 누르는 UI 부품이고, 시각적 위계는 여러 버튼 가운데 무엇을 먼저 보게 할지 정하는 원리다. 이 사전의 설명: 주 버튼 하나만 채운 강조색, 나머지는 테두리·글자 버튼으로 낮춘다." },
    { slug: "visual-interference", diff: "시각적 방해는 위계를 사용자에게 불리하게 짜는 다크 패턴이다 — FTC는 'False Hierarchy'(대비되는 눈에 띔으로 특정 선택으로 몰기)라고 부른다." },
    { slug: "elevation", diff: "엘리베이션은 면을 z축으로 띄워 위계를 만드는 한 방법이다 — 플루언트는 높이로 시각적 비중을 키워 분명한 위계를 만든다고 한다." },
    { slug: "type-scale", diff: "타입 스케일은 글자 크기 차이를 미리 정해 둔 단계표이고, 시각적 위계는 그 단계로 무엇을 먼저 읽게 할지 정하는 원리다(머티리얼 3: 역할과 크기가 분명한 위계를 만든다)." },
    { slug: "font-weight", diff: "굵기는 위계를 만드는 재료 중 하나다 — 카본은 같은 크기면 굵은 쪽이 늘 더 강조되지만, 가는 글자가 훨씬 크면 굵은 글자보다 위계가 높을 수 있다고 한다." },
    { slug: "visual-contrast", diff: "대비(시각 원리)는 다른 것을 다르게 보이게 하는 재료이고, 시각적 위계는 그런 재료로 보는 순서를 정하는 것이다 — NN/g는 둘을 다른 원리로 나란히 든다." },
    { slug: "staging", diff: "스테이징은 움직임으로 지금 볼 곳을 정하는 애니메이션 원칙이고, 시각적 위계는 크기·색·위치로 멈춘 화면의 중요도를 나눈다 — 이 사전의 설명. 스매싱 매거진은 스테이징이 빛·색·구성·움직임을 함께 쓴다고 한다." },
  ],
  prompts: {
    ko: "상품 상세 화면의 시각적 위계를 정리해 줘. 글자 크기는 상품명 28px 굵게, 가격 22px, 설명 15px 세 단계만 쓰고, 강조색은 '구매하기' 버튼 하나에만 채워 줘. '찜하기'는 테두리 버튼, 리뷰 링크는 글자 링크로 낮추고, 가격·구매 버튼 묶음과 설명 사이는 32px 띄워 줘.",
    en: "Clean up the visual hierarchy of the product detail screen: use only three type sizes (product name 28px bold, price 22px, description 15px), fill the accent color only on the 'Buy' button, demote 'Save' to an outlined button and the reviews link to a text link, and leave 32px between the price/buy group and the description.",
    wrong: [
      { text: "모든 버튼을 강조색으로 크게 해 줘", why: "모두 강조하면 아무것도 튀지 않는다 — 위계가 사라진다(NN/g)." },
      { text: "중요도는 색깔로만 구분해 줘", why: "색을 구분하기 어려운 사람에게 위계가 안 보인다. 크기·굵기·위치도 함께 쓴다(NN/g)." },
    ],
  },
  anatomy: {
    markup: [
      "UI 구성 요소가 아니라 배치 원리다. 화면에서는 글자 크기 단계, 대비, 여백·묶음의 차이로 나타난다.",
      "보이는 위계는 구조로도 같게: 가장 중요한 제목은 h1, 그 아래는 h2·h3처럼 제목 단계를 건너뛰지 않는다.",
    ],
    aria: ["눈에 보이는 순서와 읽는 순서(DOM)를 맞춘다(WCAG 1.3.2). 크기·굵기만으로 만든 제목은 화면 낭독기에 제목으로 들리지 않으니 제목 요소를 쓴다(WCAG 1.3.1)."],
    keyboard: ["키 조작은 없다. 이 사전의 설명: Tab 순서도 보이는 중요도 순서를 따른다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Visual Hierarchy in UX: Definition", url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/" },
    { title: "Interaction Design Foundation — What is Visual Hierarchy?", url: "https://ixdf.org/literature/topics/visual-hierarchy" },
    { title: "W3C — Understanding SC 1.3.1: Info and Relationships", url: "https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html" },
    { title: "Atlassian Design — Applying typography (Visual hierarchy)", url: "https://atlassian.design/foundations/typography/applying-typography" },
    { title: "Carbon Design System — Typography overview (Weights)", url: "https://carbondesignsystem.com/building-blocks/foundations/typography/overview/" },
    { title: "NN/g — 5 Principles of Visual Design in UX (Scale, Visual Hierarchy)", url: "https://www.nngroup.com/articles/principles-visual-design/" },
  ],
};

export default term;
