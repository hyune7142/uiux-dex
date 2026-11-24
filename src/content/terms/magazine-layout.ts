import type { Term } from "../schema";

const term: Term = {
  slug: "magazine-layout",
  nameKo: "매거진 레이아웃",
  nameEn: "Magazine layout",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["매거진", "잡지형 레이아웃", "신문형 레이아웃", "에디토리얼 레이아웃", "magazine", "magazine layout", "editorial layout", "news layout", "주요 기사 크게"],
  tagline: "주요 기사 하나를 크게, 나머지를 여러 단에 나눈 지면",
  summary:
    "잡지·신문 지면처럼 화면을 여러 단으로 나누고, 머리기사 하나를 크게(넓은 단·큰 그림·큰 제목) 두고 나머지 기사를 작은 단에 크기를 달리해 배치하는 편집형 배치. 편집자가 중요도에 따라 기사마다 자리와 크기를 정하는 것이 핵심이라 뉴스·블로그 첫 화면에 쓴다. 웹에서는 CSS Grid의 grid-template-areas로 지면 구획을 그리고, 긴 본문은 CSS 다단(columns)으로 나눌 수 있다.",
  usage: [
    "뉴스·블로그·쇼핑 기획전 첫 화면처럼 여러 기사를 중요도 순서로 한 번에 보여 줄 때.",
    "머리기사 → 주요 기사 → 나머지 순서로 마크업한다. 좁은 화면에서는 그 순서대로 한 단으로 쌓인다.",
    "본문을 여러 단으로 나누는 것은 화면 높이를 넘으면 위아래로 오가야 해 웹에서 불편하다 — 다단은 짧은 글에만 쓴다.",
  ],
  confusables: [
    { slug: "bento-grid", diff: "벤토 그리드는 같은 모양의 둥근 타일을 칸에 맞춰 기능을 요약한다. 매거진 레이아웃은 제목·그림·요약이 있는 기사들을 편집 중요도로 크기·단 폭을 달리한 지면이다." },
    { slug: "zigzag-layout", diff: "지그재그 레이아웃은 그림·글 한 줄을 아래로 좌우 번갈아 쌓는다. 매거진 레이아웃은 한 화면을 여러 단으로 나눠 여러 기사를 동시에 보인다." },
    { slug: "masonry-layout", diff: "마소너리는 같은 폭 카드를 자동으로 가장 짧은 단에 채운다. 매거진 레이아웃은 편집자가 머리기사의 자리와 크기를 정한다." },
  ],
  prompts: {
    ko: "블로그 첫 화면을 매거진 레이아웃으로 짜 줘. 12단 CSS Grid에서 머리기사는 왼쪽 8단(큰 그림·큰 제목·요약 두 줄), 오른쪽 4단엔 작은 기사 3개를 세로로, 그 아래 줄엔 4단짜리 기사 3개. grid-template-areas로 구획을 정하고 768px보다 좁으면 머리기사부터 한 단으로 쌓아 줘.",
    en: "Build the blog home page as a magazine layout: on a 12-column CSS grid, the lead story takes the left 8 columns (large image, large headline, two-line summary), three small stories stack in the right 4 columns, and a row of three 4-column stories sits below. Define the regions with grid-template-areas and below 768px stack everything in one column starting with the lead story.",
    wrong: [
      { text: "기사들을 벤토 그리드로 놓아 줘", slug: "bento-grid", why: "글 없는 둥근 타일 구성이 나와 기사 제목·요약이 들어갈 자리가 부족하다." },
      { text: "기사를 카드 그리드로 나열해 줘", slug: "card-grid", why: "모든 기사가 같은 크기로 나와 머리기사가 드러나지 않는다." },
    ],
  },
  anatomy: {
    markup: [
      "display: grid; grid-template-areas: \"lead lead side\" \"a b c\". 기사 하나는 <article> 안에 제목(h2/h3)·그림·요약.",
      "짧은 본문을 나눌 때만 columns: 2; column-gap: 32px.",
    ],
    aria: [
      "화면 낭독기는 문서 순서로 읽는다 — 머리기사를 먼저 마크업하고 grid로 순서를 뒤섞지 않는다(WCAG 1.3.2).",
      "기사 제목을 제목 요소로 써서 제목 단위로 건너뛸 수 있게 한다.",
    ],
    keyboard: ["배치 자체에 키 조작은 없다. 기사 링크의 Tab 순서가 보이는 순서(머리기사 → 옆 → 아래)와 맞아야 한다(WCAG 2.4.3)."],
  },
  sources: [
    { title: "MDN — grid-template-areas", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-areas" },
    { title: "MDN — Grid template areas", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Grid_template_areas" },
    { title: "MDN — CSS multi-column layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_multicol_layout" },
    { title: "Apple HIG — Layout (중요도 순서로 배치)", url: "https://developer.apple.com/design/human-interface-guidelines/layout" },
  ],
};

export default term;
