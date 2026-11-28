// /vibe-coding 안내 페이지에 싣는 용어(기존 항목 slug)와 상황별 묶음. 문장은 각 항목의 prompts.ko를 그대로 쓴다.
// 없는 slug·비교 쌍이 아닌 짝은 단위 시험(vibe-coding.test.ts)이 잡는다.
export const vibeGroups: { title: string; slugs: string[] }[] = [
  { title: "겹침 창", slugs: ["modal", "dialog", "bottom-sheet", "side-sheet", "popover", "tooltip"] },
  { title: "알림·상태 표시", slugs: ["toast", "snackbar", "banner", "badge", "spinner", "skeleton", "progress-bar"] },
  { title: "입력", slugs: ["text-field", "dropdown", "combobox", "toggle", "checkbox", "radio-button", "segmented-control", "date-picker"] },
  { title: "탐색", slugs: ["tabs", "hamburger-menu", "bottom-tab-bar", "drawer", "kebab-menu", "pagination"] },
  { title: "레이아웃", slugs: ["header", "sticky-header", "hero", "card-grid", "bento-grid", "sidebar-layout"] },
  { title: "모션", slugs: ["fade-in", "fade-up", "slide-up", "stagger", "ease-out", "spring"] },
];

/** 헷갈리는 짝(나란히 비교 페이지가 있는 쌍) */
export const vibePairs: [string, string][] = [
  ["toast", "snackbar"],
  ["modal", "dialog"],
  ["tooltip", "popover"],
  ["drawer", "bottom-sheet"],
  ["dropdown", "combobox"],
  ["toggle", "checkbox"],
  ["tabs", "segmented-control"],
  ["spinner", "skeleton"],
];
