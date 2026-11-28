import type { Term } from "../schema";

const term: Term = {
  slug: "grid-system",
  nameKo: "그리드 시스템",
  nameEn: "Grid system",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["그리드", "격자 체계", "12단 그리드", "12컬럼", "12 column grid", "grid system", "column grid", "레이아웃 그리드", "단·거터·여백", "모듈러 그리드", "원고형 그리드", "modular grid", "manuscript grid"],
  tagline: "단·거터·여백으로 모든 요소의 정렬선을 정한 틀",
  summary:
    "화면 폭을 같은 너비의 단(column) 여러 개로 나누고, 단 사이 간격(거터)과 양옆 여백(마진)을 정해 모든 요소가 그 선에 맞춰 몇 단을 차지할지로 배치하는 설계 틀. 닐슨 노먼 그룹(켈리 고든, 2022)은 데스크톱에서는 12단이면 대부분의 설계에 충분하고, 화면이 좁아질수록 단 수를 줄인다(예: 12 → 8 → 4)고 정리한다. 12는 2·3·4·6으로 나뉘어 반·3분의 1·4분의 1 칸을 모두 만들 수 있다.",
  usage: [
    "여러 페이지·여러 사람이 만드는 화면의 정렬을 맞출 때. 디자인 도구의 레이아웃 그리드와 코드의 CSS Grid를 같은 값으로 둔다.",
    "단 폭은 비율(fr·%)로, 거터는 고정값(16·24px)으로 두고 화면 폭 구간마다 단 수·거터를 바꾼다.",
    "그리드는 보이지 않는 기준선이다. 카드 그리드·벤토 그리드·매거진 레이아웃은 모두 이 틀 위에서 몇 단을 쓰느냐로 만든다.",
  ],
  confusables: [
    { slug: "card-grid", diff: "카드 그리드는 같은 크기 카드가 반복되는 화면 결과물이다. 그리드 시스템은 그 카드가 몇 단을 차지할지 정하는 보이지 않는 기준 틀이다." },
    { slug: "masonry-layout", diff: "마소너리는 단은 맞추지만 가로줄은 맞추지 않는 배치다. 그리드 시스템의 행·단 교차점(모듈)에 맞춘 배치는 가로줄도 반듯하다." },
    { slug: "single-column-form", diff: "한 단 폼은 그리드가 여러 단이어도 입력칸을 한 단으로만 쌓는 폼 배치 규칙이다. 그리드 시스템은 그 폼이 12단 중 몇 단(예: 8단) 폭을 쓸지 정한다." },
    { slug: "responsive-layout", diff: "반응형 레이아웃은 브레이크포인트마다 배치를 바꾸는 방식이다. 닐슨 노먼 그룹은 화면 크기마다 단 수를 달리 쓰는 예(4·8·12단)를 든다." },
    { slug: "full-bleed", diff: "풀블리드는 격자를 바깥 단·가운데 단으로 나눠 일부 항목만 화면 끝까지 꺼내는 배치다(MDN Grid wrapper)." },
    { slug: "symmetry", diff: "대칭성은 대칭으로 놓인 것을 한 묶음·균형으로 보는 지각 원리다. 공간을 고르게 나누는 그리드 시스템이 대칭과 질서를 만들기 쉽게 한다(IxDF)." },
    { slug: "baseline-grid", diff: "그리드 시스템은 세로 단(column)으로 가로 배치를 나누고, 베이스라인 그리드는 촘촘한 가로 줄로 글자의 세로 위치를 맞춘다 — 플루언트는 둘을 다른 격자 종류로 나란히 든다." },
    { slug: "base-unit", diff: "'8pt 그리드'는 간격 값을 8의 배수로 맞추는 규칙(기본 간격 단위)이고, 그리드 시스템은 화면을 단과 거터로 나누는 배치 틀이다 — 이름에 '그리드'가 같이 붙어 헷갈린다(이 사전의 설명)." },
    { slug: "container", diff: "컨테이너는 그리드를 감싸 최대 폭과 가운데 자리를 정하는 바깥 틀이고, 그리드 시스템은 그 안을 단·거터로 나누는 체계다(USWDS: 컨테이너·행·열)." },
    { slug: "stack", diff: "스택은 한 방향으로만 같은 간격으로 쌓는 틀이고, 그리드 시스템은 행과 열 두 방향으로 나누는 체계다." },
  ],
  prompts: {
    ko: "페이지 레이아웃을 12단 그리드 시스템으로 잡아 줘. 1200px 최대 폭, 거터 24px, 양옆 여백 32px. 1024px보다 좁으면 8단·거터 16px, 640px보다 좁으면 4단·여백 16px. 본문은 8단, 옆 칸은 4단을 쓰고, 좁은 화면에서는 둘 다 전체 단을 써 줘. CSS 변수로 단 수·거터를 정해.",
    en: "Set up the page on a 12-column grid system: 1200px max width, 24px gutters and 32px side margins. Below 1024px switch to 8 columns with 16px gutters, below 640px to 4 columns with 16px margins. The main content spans 8 columns and the aside 4; on narrow screens both span all columns. Define column count and gutter as CSS variables.",
    wrong: [
      { text: "카드 그리드로 레이아웃 잡아 줘", slug: "card-grid", why: "같은 크기 카드 목록이 나온다. 페이지 전체의 정렬 기준이 필요하면 '12단 그리드 시스템'과 단·거터·여백 값을 말한다." },
      { text: "격자 무늬 배경 깔아 줘", why: "눈에 보이는 장식 선이 그려진다. 그리드 시스템은 보이지 않는 정렬 기준이다." },
    ],
  },
  anatomy: {
    markup: [
      "display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; padding-inline: 32px.",
      "요소마다 grid-column: span 8처럼 차지할 단 수를 정하고, @media(또는 컨테이너 쿼리)로 단 수를 바꾼다.",
    ],
    aria: [
      "그리드는 보이는 배치일 뿐 의미가 없다 — 문서 순서를 읽는 순서대로 두고 grid로 순서를 바꾸지 않는다(WCAG 1.3.2).",
      "400% 확대(가로 320px)에서도 가로 스크롤 없이 한 단으로 흘러야 한다(WCAG 1.4.10 재배치).",
    ],
    keyboard: ["키 조작은 없다. Tab 순서가 단을 가로지르며 튀지 않는지 확인한다(WCAG 2.4.3)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Using Grids in Interface Designs", url: "https://www.nngroup.com/articles/using-grids-in-interface-designs/" },
    { title: "MDN — grid-template-columns", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-columns" },
    { title: "MDN — Realizing common layouts using grids (12단 예시)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Realizing_common_layouts_using_grids" },
    { title: "WCAG 2.2 — Understanding 1.4.10 Reflow", url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html" },
    { title: "Fluent 2 — Layout (Grid types: column, manuscript, modular)", url: "https://fluent2.microsoft.design/layout" },
  ],
};

export default term;
