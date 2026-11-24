import type { Category } from "./schema";

// 분류 체계 (docs/02-prd.md). 순서가 곧 목록 화면의 순서다.
export const categories: Category[] = [
  {
    slug: "components",
    nameKo: "컴포넌트",
    nameEn: "Components",
    subcategories: [
      { slug: "input", nameKo: "입력", nameEn: "Input" },
      { slug: "action", nameKo: "버튼·실행", nameEn: "Action" },
      { slug: "navigation", nameKo: "탐색", nameEn: "Navigation" },
      { slug: "feedback", nameKo: "피드백", nameEn: "Feedback" },
      { slug: "overlay", nameKo: "겹침 창", nameEn: "Overlay" },
      // 여러 콘텐츠를 보여 주는 위젯(캐러셀 등)
      { slug: "content", nameKo: "콘텐츠", nameEn: "Content" },
    ],
  },
  {
    slug: "layout-patterns",
    nameKo: "레이아웃·패턴",
    nameEn: "Layout & Patterns",
    subcategories: [
      { slug: "section", nameKo: "페이지 구역", nameEn: "Section" },
      { slug: "arrangement", nameKo: "배치", nameEn: "Arrangement" },
      { slug: "flow", nameKo: "흐름", nameEn: "Flow" },
    ],
  },
  {
    slug: "motion",
    nameKo: "모션",
    nameEn: "Motion",
    subcategories: [
      { slug: "enter-exit", nameKo: "등장·퇴장", nameEn: "Enter / Exit" },
      { slug: "easing", nameKo: "이징", nameEn: "Easing" },
      // 요소가 아니라 글자·숫자 자체가 움직이는 효과(마키·카운트 업·타이핑)
      { slug: "text-effect", nameKo: "텍스트 효과", nameEn: "Text effects" },
    ],
  },
  {
    slug: "ux-principles",
    nameKo: "UX 원리",
    nameEn: "UX Principles",
    subcategories: [{ slug: "cognitive-bias", nameKo: "인지 편향", nameEn: "Cognitive bias" }],
  },
];
