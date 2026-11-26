import type { Term } from "../schema";

const term: Term = {
  slug: "baseline-grid",
  nameKo: "베이스라인·수직 리듬",
  nameEn: "Baseline grid / Vertical rhythm",
  category: "style",
  subcategory: "typography",
  aliases: ["베이스라인", "베이스라인 그리드", "기준선", "글자 기준선", "수직 리듬", "세로 리듬", "baseline", "baseline grid", "vertical rhythm"],
  tagline: "글줄이 놓이는 선을 일정한 간격에 맞춘다",
  summary:
    "글자가 얹히는 보이지 않는 선(베이스라인)을 일정한 세로 간격에 맞춰 화면 전체에 고른 리듬을 만드는 것. 머티리얼 3는 '베이스라인은 글줄이 얹히는 보이지 않는 선'이라 하고, 글자와 요소 사이 세로 거리를 잴 때 중요한 기준이라고 한다(안드로이드·플랫폼 공통 명세용, 웹·iOS는 여백과 경계 상자로 잰다). 플루언트는 '베이스라인 그리드는 글자의 정렬과 간격 기준을 주는 촘촘한 가로 줄'이라 하고, 베이스라인을 정해진 격자에 맞추면 '사람의 뇌가 훑기 쉬운 수직 리듬'이 생긴다고 쓴다. GOV.UK는 타입 스케일의 모든 단계가 5px의 배수인 행간을 써서 일관된 수직 리듬을 만들고 페이지를 훑고 읽기 쉽게 한다고 한다.",
  usage: [
    "행간과 세로 여백을 같은 단위의 배수로 맞춘다 — GOV.UK는 행간을 5px의 배수로 둔다. 단위는 시스템마다 다르게 정할 수 있다(이 사전의 설명).",
    "플루언트: 여러 단에 걸친 내용에 특히 유용하다 — 옆 단끼리 글줄 높이가 맞아 보인다는 것은 이 사전의 설명.",
    "머티리얼 3: 웹·iOS는 여백과 경계 상자로, 안드로이드는 베이스라인 기준 거리로 간격을 적는다.",
  ],
  confusables: [
    { slug: "line-height", diff: "행간은 줄과 줄 사이 높이 하나이고, 베이스라인·수직 리듬은 그 행간과 여백을 일정한 단위의 배수로 맞춰 화면 전체 글줄이 같은 격자에 서게 하는 것이다(GOV.UK: 행간이 5px의 배수)." },
    { slug: "grid-system", diff: "그리드 시스템은 주로 세로 단(column)과 거터로 가로 배치를 나누고, 베이스라인 그리드는 촘촘한 가로 줄로 글자의 세로 위치를 맞춘다 — 플루언트는 둘을 다른 격자 종류로 나란히 든다." },
    { slug: "base-unit", diff: "기본 간격 단위는 모든 간격의 바탕 수이고, 베이스라인 그리드는 글줄이 놓이는 가로 줄 격자다. 행간도 같은 단위의 배수로 맞추면 둘이 이어진다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "본문에 4px 베이스라인 리듬을 맞춰 줘: 글자 크기 16px·행간 24px, 제목 행간 32px, 문단 사이 여백 16px·24px처럼 모든 세로 값을 4의 배수로. 개발자 도구로 겹쳐 볼 수 있게 4px 줄무늬 배경을 켜는 클래스도 만들어 줘.",
    en: "Apply a 4px baseline rhythm to body text: 16px font with 24px line height, 32px line height for headings, 16px/24px paragraph spacing — every vertical value a multiple of 4. Add a debug class that shows a 4px striped background.",
    wrong: [
      { text: "줄 간격 일정하게 해 줘", slug: "line-height", why: "행간 하나만 고쳐진다. 행간·여백·제목까지 같은 단위로 맞추려면 '베이스라인(수직 리듬)'이라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["CSS에는 베이스라인 격자 속성이 따로 없다 — 행간·margin·padding을 같은 단위의 배수로 맞춰 흉내 낸다(이 사전의 설명)."],
    aria: ["리듬을 맞추려고 행간을 너무 줄이지 않는다 — 본문 행간 1.5 이상(MDN line-height)."],
    keyboard: ["배치 규칙이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Material Design 3 — Applying type (Using the baseline)", url: "https://m3.material.io/styles/typography/applying-type" },
    { title: "Fluent 2 — Layout (Baseline grid)", url: "https://fluent2.microsoft.design/layout" },
    { title: "GOV.UK Design System — Type scale (vertical rhythm)", url: "https://design-system.service.gov.uk/styles/type-scale/" },
  ],
};

export default term;
