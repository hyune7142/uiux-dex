import type { Term } from "../schema";

const term: Term = {
  slug: "responsive-spacing",
  nameKo: "반응형 간격",
  nameEn: "Responsive spacing",
  category: "style",
  subcategory: "spacing",
  aliases: ["반응형 간격", "반응형 여백", "화면별 간격", "중단점 간격", "responsive spacing", "adaptive spacing", "breakpoint spacing"],
  tagline: "화면 크기에 따라 간격 단계를 바꾼다",
  summary:
    "화면 크기에 맞춰 같은 자리의 간격을 다르게 하는 것. GOV.UK는 간격 스케일을 둘로 나누며 '반응형 간격 스케일은 화면 크기에 따라 바뀐다'고 한다 — 태블릿 중단점(640px)보다 넓으면 '큰 화면' 값을 쓰고, 가장 작은 단위(0~3)는 모든 화면에서 같다. 플루언트는 '반응형 상황에서는 컴포넌트·패턴·레이아웃 안의 간격을 여러 기기의 크기에 맞게 바꾸는 것을 고려하라'고 한다. 카본은 간격 토큰 자체는 화면 크기에 따라 값이 바뀌지 않지만, 중단점에서 스케일을 한두 단계 건너뛰는 것은 괜찮다고 한다(예: 1440px에서 $spacing-05, 768px에서 $spacing-03).",
  table: {
    head: ["간격 단위 (GOV.UK)", "작은 화면", "큰 화면(640px 넘음)"],
    rows: [["0~3", "0 · 5 · 10 · 15px", "같음"], ["4", "15px", "20px"], ["6", "20px", "30px"], ["8", "30px", "50px"], ["9", "40px", "60px"]],
  },
  usage: [
    "카본: 중단점에서 간격 스케일을 한 단계(또는 몇 단계) 건너뛴다(예: 1440px에서 $spacing-05, 768px에서 $spacing-03). GOV.UK: 단계는 그대로 두고 같은 단계의 값이 화면 크기에 따라 바뀐다(단위 8: 작은 화면 30px, 큰 화면 50px).",
    "작은 간격(아이콘과 글자 사이 등)은 화면이 바뀌어도 그대로 둔다(GOV.UK: 0~3단위는 모든 화면에서 같다).",
    "플루언트: 일관된 간격을 기계적으로 쓰지 말고 일관성을 만드는 도구로 쓴다.",
  ],
  confusables: [
    { slug: "spacing-scale", diff: "간격 스케일은 쓸 수 있는 값의 목록이고, 반응형 간격은 화면 크기에 따라 그 목록에서 다른 단계를 고르는 규칙이다." },
    { slug: "fluid-typography", diff: "유동 타이포그래피는 글자 크기를 화면 폭에 따라 이어서 바꾸고, 반응형 간격은 간격을 중단점마다 단계로 바꾼다(GOV.UK·카본) — 이어서 바꿀지 단계로 바꿀지가 다르다(이 사전의 설명)." },
    { slug: "responsive-layout", diff: "반응형 레이아웃은 배치(단 수·순서)를 바꾸고, 반응형 간격은 같은 배치 안의 간격 크기를 바꾼다." },
  ],
  prompts: {
    ko: "섹션 간격을 반응형으로 해 줘: 640px 이하에서는 섹션 위아래 40px·카드 사이 16px, 그보다 넓으면 64px·24px. 버튼 안 아이콘과 글자 사이 8px은 화면과 상관없이 그대로 둬.",
    en: "Make section spacing responsive: at 640px and below use 40px above/below sections and 16px between cards; wider than that use 64px and 24px. Keep the 8px gap between button icon and label at all sizes.",
    wrong: [
      { text: "간격을 vw로 해서 화면 따라 늘어나게", why: "출처들은 중단점에서 정해 둔 값으로 바꾼다 — 카본은 스케일 단계를 건너뛰고, GOV.UK는 단계별 작은 화면·큰 화면 값을 둔다. 스케일 밖 값이 마구 생기지 않게 단계를 말한다." },
    ],
  },
  anatomy: {
    markup: ["@media (min-width: 641px) { --space-section: 64px; } 처럼 중단점에서 간격 변수 값만 바꾼다(이 사전의 설명). GOV.UK는 반응형 간격 도우미(responsive spacing helpers)를 둔다."],
    aria: ["좁은 화면에서 간격을 줄여도 누를 수 있는 요소 사이가 너무 붙지 않게 한다(이 사전의 설명)."],
    keyboard: ["배치 규칙이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "GOV.UK Design System — Spacing (Responsive spacing)", url: "https://design-system.service.gov.uk/styles/spacing/" },
    { title: "Fluent 2 — Layout (Responsive spacing)", url: "https://fluent2.microsoft.design/layout" },
    { title: "Carbon Design System — Spacing overview (FAQ)", url: "https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/" },
  ],
};

export default term;
