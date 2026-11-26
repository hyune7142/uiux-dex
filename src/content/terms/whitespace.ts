import type { Term } from "../schema";

const term: Term = {
  slug: "whitespace",
  nameKo: "여백",
  nameEn: "White space / Negative space",
  category: "style",
  subcategory: "spacing",
  aliases: ["여백", "화이트 스페이스", "네거티브 스페이스", "빈 공간", "숨 쉴 공간", "white space", "whitespace", "negative space", "empty space", "breathing room"],
  tagline: "요소 사이의 빈 공간이 눈을 쉬게 한다",
  summary:
    "요소 사이와 안쪽의 표시되지 않은 빈 공간. IxDF는 '네거티브 스페이스(화이트 스페이스라고도 한다)는 디자인의 시각 요소 사이·안의 표시되지 않은 영역'이고 어떤 색·무늬·배경 이미지여도 되며, 요소 사이 균형을 만들고 내용에 '숨 쉴 공간'을 준다고 쓴다. 카본은 '빈 공간 — 화이트 스페이스라고도 한다 — 은 디자인에서 중요하다'며 구역을 나누고 특정 요소에 초점을 주며 정보 처리를 돕는다고 하고, 부분은 빽빽해도 페이지 전체가 붐비면 안 되며 눈이 쉴 여백이 있어야 한다고 한다. 플루언트도 '여백은 눈을 쉬게 하고 정보를 처리하게 한다'고 쓴다.",
  usage: [
    "중요한 요소 둘레에 여백을 더 준다 — 카본·플루언트: 둘레 공간이 많은 요소일수록 더 중요해 보이고, 붙어 있는 요소는 하나하나 처리되지 않고 지나치기 쉽다.",
    "선 대신 여백으로 구역을 나눈다(카본: 선이나 다른 그래픽 없이 내용 구역을 만든다).",
    "NN/g: 폼에서 라벨을 자기 입력 칸에 더 가깝게, 관련 칸끼리 묶어 여백으로 무리를 보여 주면 응답 시간과 노력이 준다.",
    "미니멀리즘은 여백을 '뼈대'로 쓴다(Smashing Magazine) — 미니멀리즘 항목.",
  ],
  confusables: [
    { slug: "proximity", diff: "근접성은 가까운 것끼리 한 무리로 보이는 지각 원리이고, 여백은 그 거리를 만드는 빈 공간 자체다 — 여백을 늘리면 관계가 약해진다(카본·플루언트)." },
    { slug: "spacing-scale", diff: "간격 스케일은 여백에 쓸 값을 미리 정한 목록이고, 여백은 빈 공간이라는 개념이다." },
    { slug: "minimalism", diff: "미니멀리즘은 덜어 내는 시각 스타일 전체이고, 여백은 그 핵심 재료 하나다 — NN/g가 꼽은 미니멀리즘 특징 중 하나가 '여백 최대화'." },
    { slug: "density", diff: "밀도는 같은 공간에 담는 내용의 양이고, 여백은 그 양을 정하는 빈 공간 자체다 — 머티리얼 3는 여백·간격을 바꿔 밀도를 높이고 낮춘다." },
  ],
  prompts: {
    ko: "요금제 섹션에 여백을 넉넉히 줘: 섹션 위아래 96px, 카드 사이 32px, 카드 안쪽 32px. 구분선은 빼고 여백으로 묶어 주고, 추천 요금제 카드 둘레는 여백을 조금 더 줘서 눈에 띄게.",
    en: "Give the pricing section generous white space: 96px above and below, 32px between cards, 32px inside cards. Remove dividers and group with space instead, and give the recommended plan a bit more surrounding space so it stands out.",
    wrong: [
      { text: "빈 곳 없게 꽉 채워 줘", why: "카본: 페이지 전체가 붐비면 정보가 혼란스럽고 압도적이다 — 눈이 쉴 여백이 있어야 한다." },
    ],
  },
  anatomy: {
    markup: ["margin·padding·gap으로 만든다(카본). 빈 <div>로 여백을 만들지 않는다(이 사전의 설명)."],
    aria: ["여백은 화면 낭독기에 전해지지 않는다 — 여백으로 묶은 무리는 제목·목록·fieldset 같은 구조로도 묶는다(이 사전의 설명)."],
    keyboard: ["빈 공간이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "IxDF — Negative Space", url: "https://ixdf.org/literature/topics/negative-space" },
    { title: "Carbon Design System — Spacing overview (White space)", url: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/" },
    { title: "Fluent 2 — Layout (empty space)", url: "https://fluent2.microsoft.design/layout" },
    { title: "NN/g — Form Design Quick Fix: Group Form Elements Effectively Using White Space", url: "https://www.nngroup.com/articles/form-design-white-space/" },
    { title: "Smashing Magazine — Principles Of Minimalist Web Design, With Examples", url: "https://www.smashingmagazine.com/2010/05/principles-of-minimalist-web-design-with-examples/" },
    { title: "NN/g — The Characteristics of Minimalism in Web Design", url: "https://www.nngroup.com/articles/characteristics-minimalism/" },
  ],
};

export default term;
