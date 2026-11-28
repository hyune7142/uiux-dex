import type { Term } from "../schema";

const term: Term = {
  slug: "spacing-scale",
  nameKo: "간격 스케일",
  nameEn: "Spacing scale",
  category: "style",
  subcategory: "spacing",
  aliases: ["간격 스케일", "간격 단계", "여백 단계", "스페이싱 스케일", "간격 토큰", "spacing scale", "spacing ramp", "space tokens", "spacing tokens", "spacer"],
  tagline: "쓸 수 있는 간격 값을 몇 단계로 정해 둔다",
  summary:
    "요소 사이·안쪽 여백에 쓸 수 있는 간격 값을 몇 단계로 정해 둔 목록. 애틀래시안은 '화면 요소를 일관되게 배치하는 데 쓰는 제한된 간격 값의 묶음'이라 하고, 8px 기본 단위의 배수로 0~80px을 둔다(space.200 = 기본 단위의 200% = 16px). 카본은 '간격은 요소와 컴포넌트 사이의 빈 영역이고, 코드에서는 흔히 margin과 padding으로 정한다'며 2·4·8의 배수로 된 단계($spacing-01 2px ~ $spacing-13 160px)를 두고, 단계 밖의 값은 되도록 피하라고 한다. 플루언트는 4px 기본 단위의 '전역 간격 램프', GOV.UK는 화면 크기에 따라 바뀌는 반응형 스케일과 고정 스케일 두 가지를 둔다.",
  table: {
    head: ["출처", "기본 단위", "단계 예"],
    rows: [
      ["애틀래시안", "8px", "2 · 4 · 6 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64 · 80px (space.025 ~ space.1000)"],
      ["카본", "2·4·8의 배수", "2 · 4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 160px"],
      ["플루언트", "4px (2·6·10은 아이콘 맞춤 예외)", "0 · 2 · 4 · 6 · 8 · 10 · 12 · 16 · 20 · 24 · 28 · 32 …"],
      ["GOV.UK", "(단위 이름 없음 — 값이 모두 5의 배수)", "0 · 5 · 10 · 15 · 20 · 25 · 30 · 40 · 50 · 60px(0~9단계) — 반응형 스케일은 작은 화면에서 4단계부터 작아진다"],
    ],
  },
  usage: [
    "간격을 정할 때 픽셀을 직접 쓰지 말고 스케일의 토큰을 쓴다(애틀래시안: raw 픽셀·rem 대신 space 토큰).",
    "애틀래시안 쓰임: 0~8px은 작은 아이콘과 글자 사이·작은 컴포넌트 안쪽, 12~24px은 버튼 안쪽·카드 안 세로 간격, 32~80px은 페이지 구역 사이.",
    "카본: 단계 밖 값은 예외로만, 퍼센트(1/2, 1/3)로 페이지를 나누는 것은 괜찮다.",
  ],
  confusables: [
    { slug: "base-unit", diff: "기본 간격 단위는 스케일을 만드는 바탕 수(8px·4px) 하나이고, 간격 스케일은 그 배수로 만든 실제 값들의 목록이다(애틀래시안: 기본 단위가 스케일을 정한다)." },
    { slug: "type-scale", diff: "타입 스케일은 글자 크기 단계, 간격 스케일은 빈 공간 크기 단계다 — 카본은 간격 스케일이 2x 그리드·타입 스케일과 짝을 이룬다고 한다." },
    { slug: "whitespace", diff: "여백(화이트 스페이스)은 빈 공간이라는 개념이고, 간격 스케일은 그 빈 공간에 쓸 값을 미리 정한 목록이다." },
    { slug: "responsive-spacing", diff: "반응형 간격은 화면 크기에 따라 스케일의 다른 단계를 고르는 규칙이다 — 카본: 토큰 값은 그대로, 중단점에서 한두 단계 건너뛴다." },
    { slug: "stack", diff: "스택은 간격 값 하나를 골라 자식 사이에 고르게 넣는 배치 틀이고, 간격 단계는 쓸 수 있는 간격 값의 목록이다." },
  ],
  prompts: {
    ko: "간격을 8px 기본 단위 스케일로 정리해 줘: --space-1 4px, --space-2 8px, --space-3 12px, --space-4 16px, --space-6 24px, --space-8 32px, --space-12 48px. 모든 margin·padding·gap은 이 변수만 쓰고, 스케일 밖 값(13px, 18px 등)은 가장 가까운 단계로 바꿔 줘.",
    en: "Normalize spacing to an 8px-based scale: --space-1 4px, --space-2 8px, --space-3 12px, --space-4 16px, --space-6 24px, --space-8 32px, --space-12 48px. Use only these for margin, padding and gap, and snap off-scale values (13px, 18px) to the nearest step.",
    wrong: [
      { text: "여백 적당히 넉넉하게", why: "값이 요소마다 제각각 정해진다. 스케일(단계 목록)과 어디에 어느 단계를 쓸지 말한다." },
    ],
  },
  anatomy: {
    markup: ["CSS 변수(--space-4: 1rem) 또는 디자인 토큰으로 두고 margin·padding·gap에 쓴다(카본: 간격은 margin과 padding으로 정한다)."],
    aria: ["간격 자체는 접근성 트리에 나오지 않는다. 누를 수 있는 요소 사이 간격은 최소 터치 영역 기준과 함께 본다(이 사전의 설명)."],
    keyboard: ["배치 값이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Atlassian Design — Spacing", url: "https://atlassian.design/foundations/spacing" },
    { title: "Carbon Design System — Spacing overview", url: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/" },
    { title: "Fluent 2 — Layout (Global spacing ramp)", url: "https://fluent2.microsoft.design/layout" },
    { title: "GOV.UK Design System — Spacing", url: "https://design-system.service.gov.uk/styles/spacing/" },
  ],
};

export default term;
