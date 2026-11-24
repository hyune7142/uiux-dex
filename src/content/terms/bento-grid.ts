import type { Term } from "../schema";

const term: Term = {
  slug: "bento-grid",
  nameKo: "벤토 그리드",
  nameEn: "Bento grid",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["벤토", "벤또 그리드", "도시락 그리드", "도시락 레이아웃", "bento", "bento grid", "bento box layout", "크기 다른 타일 배치"],
  tagline: "크기가 다른 둥근 타일을 도시락 칸처럼 맞춰 넣은 배치",
  summary:
    "크기가 서로 다른 둥근 사각형 타일을 일본 도시락(벤토) 칸처럼 빈틈없이 맞춰 넣은 배치. 큰 타일이 주인공, 작은 타일이 곁가지가 되어 크기만으로 중요도가 드러난다. 애플 제품 소개 화면에서 널리 퍼진 표현이다.",
  usage: [
    "제품의 기능 여러 개를 한 화면에 요약하는 소개 구역, 대시보드 첫 화면처럼 무게가 다른 내용을 한눈에 보일 때.",
    "모든 칸이 같은 무게의 목록(상품·글)이면 같은 크기 칸이 반복되는 카드 그리드가 맞다.",
    "좁은 화면에서는 한 줄로 쌓이므로 큰 타일 → 작은 타일 순서가 읽는 순서와 같게 마크업한다.",
  ],
  confusables: [
    { slug: "card-grid", diff: "카드 그리드는 같은 크기 카드가 반복되는 목록이고, 벤토 그리드는 크기가 다른 타일로 중요도를 나눈 한 장의 구성이다." },
    { slug: "hero", diff: "히어로는 첫 화면 맨 위의 소개 구역 하나이고, 벤토 그리드는 여러 내용을 타일로 나눠 담는 배치 방식이다. 히어로 아래 기능 소개에 벤토를 자주 쓴다." },
    { slug: "masonry-layout", diff: "마소너리는 같은 폭 카드가 높이만 달라 가로줄 없이 엇갈려 쌓인다. 벤토 그리드는 가로·세로 칸을 맞춰 몇 개 타일만 크게 키운다." },
    { slug: "magazine-layout", diff: "매거진 레이아웃은 제목·그림·요약을 갖춘 기사들을 편집 중요도로 크기를 달리한 지면이다. 벤토 그리드는 짧은 이름의 타일로 기능을 요약한다." },
    { slug: "dashboard-layout", diff: "대시보드 레이아웃은 실제 숫자·그래프를 매일 보는 화면 유형이다. 벤토 그리드는 배치 방식이라 대시보드 타일 배치에 빌려 쓰기도 한다." },
  ],
  prompts: {
    ko: "기능 소개 구역을 벤토 그리드로 만들어 줘. CSS Grid 4열, 칸 사이 16px, 모서리 20px. '빠른 검색' 타일은 2열×2행으로 크게, 나머지 4개는 1칸씩. 768px보다 좁으면 1열로 쌓고 마크업 순서(큰 타일 먼저)대로 보이게.",
    en: "Lay out the features section as a bento grid: CSS Grid with 4 columns, 16px gaps and 20px corner radius. Make the 'Fast search' tile span 2 columns × 2 rows and the other four tiles one cell each. Below 768px stack them in one column in source order, largest tile first.",
    wrong: [
      { text: "기능을 카드 그리드로 나열해 줘", slug: "card-grid", why: "같은 크기 카드가 줄지어 나와 무엇이 주인공인지 보이지 않는다." },
      { text: "Masonry로 배치해 줘", slug: "masonry-layout", why: "핀터레스트처럼 높이만 다른 칸이 세로로 엇갈려 쌓이는 배치가 나온다. 가로·세로 칸을 맞춘 도시락 모양이면 벤토 그리드." },
    ],
  },
  anatomy: {
    markup: ["display: grid + grid-template-columns: repeat(4, 1fr). 큰 타일은 grid-column: span 2; grid-row: span 2.", "타일 하나하나는 <article>이나 <li>. 시각 순서와 문서 순서를 같게 둔다(grid로 순서를 바꾸지 않기)."],
    aria: ["화면 낭독기는 문서 순서로 읽는다 — 큰 타일을 먼저 마크업한다.", "타일 위 글자는 배경 그림 위에서도 4.5:1 대비."],
    keyboard: ["배치 자체에는 키 조작이 없다. 타일이 링크면 Tab 순서가 보이는 순서(왼→오, 위→아래)와 맞아야 한다(WCAG 2.4.3)."],
  },
  sources: [
    { title: "MDN — CSS grid layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout" },
    { title: "MDN — grid-column", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-column" },
    { title: "Framer — Bento grids", url: "https://www.framer.com/dictionary/bento-grids" },
  ],
};

export default term;
