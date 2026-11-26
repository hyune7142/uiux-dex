import type { Term } from "../schema";

const term: Term = {
  slug: "base-unit",
  nameKo: "기본 간격 단위",
  nameEn: "Base unit / 8pt grid",
  category: "style",
  subcategory: "spacing",
  aliases: ["기본 간격 단위", "기본 단위", "8pt 그리드", "8px 그리드", "4pt 그리드", "8의 배수", "base unit", "8pt grid", "8px grid", "4px grid", "8-point grid"],
  tagline: "모든 간격을 한 수(8·4)의 배수로 맞춘다",
  summary:
    "모든 간격·크기를 그 배수로 맞추는 바탕 수. 애틀래시안은 '간격 체계는 8픽셀 기본 단위를 중심으로 짜였고, 이 기본 단위가 간격 스케일을 정하고 앱 사이의 시각적 일관성을 보장한다'고 하며, USWDS도 간격 단위 토큰이 8px의 배수에 바탕을 둔다고 쓴다. 플루언트는 '기본 단위는 4픽셀이며, 4배 체계는 혼란을 줄이고 구현하기 쉽다'고 하고, 2·6·10은 아이콘의 여백을 4px 격자에 맞추기 위한 예외라고 한다. 카본은 2·4·8의 배수를 쓴다 — 기본 단위는 출처마다 8 또는 4로 다르다.",
  table: {
    head: ["출처", "기본 단위"],
    rows: [["애틀래시안", "8px (space.100)"], ["USWDS", "8px의 배수(작은 크기용 토큰 따로)"], ["플루언트", "4px (2·6·10은 아이콘 예외)"], ["카본", "2·4·8의 배수"]],
  },
  usage: [
    "간격을 기본 단위의 배수로 맞추면 값 고르기가 쉬워진다(플루언트: 4배 체계는 혼란을 줄이고 구현하기 쉽다). 컴포넌트 높이·아이콘 크기까지 같은 단위로 맞추는 것은 이 사전의 설명.",
    "흔히 '8pt 그리드'라 부르는 것은 이 8px(포인트) 기본 단위를 말한다 — 화면을 나누는 그리드 시스템(단·거터)과는 다른 뜻이다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "spacing-scale", diff: "기본 간격 단위는 바탕 수 하나, 간격 스케일은 그 배수로 만든 값 목록이다." },
    { slug: "grid-system", diff: "그리드 시스템은 화면을 단(column)과 거터로 나누는 배치 틀이고, '8pt 그리드'는 간격 값을 8의 배수로 맞추는 규칙이다 — 이름에 '그리드'가 같이 붙어 헷갈린다(이 사전의 설명)." },
    { slug: "baseline-grid", diff: "베이스라인 그리드는 글줄이 놓이는 가로 줄 격자이고, 기본 간격 단위는 모든 간격의 바탕 수다. 행간도 같은 단위의 배수로 맞추면 둘이 이어진다(이 사전의 설명)." },
  ],
  prompts: {
    ko: "이 화면을 8pt 그리드로 맞춰 줘: 모든 간격·패딩·컴포넌트 높이를 8의 배수(작은 곳은 4)로. 버튼 높이 40px, 입력 칸 48px, 카드 안쪽 여백 16px·24px처럼.",
    en: "Align this screen to an 8pt grid: every gap, padding and component height a multiple of 8 (4 for tight spots) — e.g., 40px buttons, 48px inputs, 16px/24px card padding.",
    wrong: [
      { text: "8pt 그리드 넣어 줘", slug: "grid-system", why: "12단 같은 화면 격자(그리드 시스템)를 만들 수 있다. 간격 값 규칙이면 '모든 간격을 8의 배수로'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["--unit: 8px; 간격은 calc(var(--unit) * n) 또는 미리 계산한 토큰으로(이 사전의 설명). 애틀래시안 space.100 = 8px = 0.5rem."],
    aria: ["간격을 줄이다 누를 수 있는 요소가 너무 작아지지 않게 한다(이 사전의 설명)."],
    keyboard: ["배치 규칙이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Atlassian Design — Spacing (8 pixel base unit)", url: "https://atlassian.design/foundations/spacing" },
    { title: "USWDS — Spacing units", url: "https://designsystem.digital.gov/design-tokens/spacing-units/" },
    { title: "Fluent 2 — Layout (base unit)", url: "https://fluent2.microsoft.design/layout" },
    { title: "Carbon Design System — Spacing overview", url: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/" },
  ],
};

export default term;
