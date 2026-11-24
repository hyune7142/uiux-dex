import type { Term } from "../schema";

const term: Term = {
  slug: "masonry-layout",
  nameKo: "마소너리",
  nameEn: "Masonry layout",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["메이슨리", "매서너리", "벽돌 쌓기", "벽돌 격자", "핀터레스트 레이아웃", "masonry", "masonry grid", "grid lanes", "grid-lanes", "높이 다른 카드 엇갈려 쌓기"],
  tagline: "높이가 다른 카드를 빈틈없이 벽돌처럼 엇갈려 쌓는 배치",
  summary:
    "폭은 같고 높이가 제각각인 카드를 여러 단에 나눠, 각 카드를 지금 가장 짧은 단 아래에 붙여 세로 빈틈 없이 벽돌처럼 쌓는 배치. 가로줄을 맞추지 않으므로 사진·핀처럼 길이가 다른 내용을 많이 보여 줄 때 쓴다. CSS 표준은 아직 실험 단계다: 오랜 문법 논쟁 끝에 CSS Grid Level 3에서 'Grid Lanes'(display: grid-lanes)라는 이름으로 정리됐고, MDN 호환성 표(2026-11 기준)로 사파리 26.4부터 지원, 파이어폭스는 시험판에서만, 크롬·엣지 정식판은 아직 지원하지 않는다.",
  usage: [
    "사진 모음, 영감 보드, 레시피·글 미리보기처럼 높이가 제각각이고 순서가 크게 중요하지 않은 많은 카드.",
    "지금 쓸 수 있는 대안은 둘이다. CSS columns(column-count)는 간단하지만 1단 위→아래, 그다음 2단 순서로 채워 왼→오 읽는 순서가 깨진다. 자바스크립트(예: Masonry 라이브러리)는 카드마다 가장 짧은 단을 계산해 왼→오 순서를 지키지만 그림이 늦게 뜨면 다시 계산해야 한다. grid-lanes를 쓸 때는 @supports로 감싸고 평범한 격자로 물러서게 한다.",
    "순서가 중요한 목록(최신순·순위)이나 비교해야 하는 상품은 가로줄이 맞는 카드 그리드가 낫다. 무게가 다른 내용을 크기로 나누려면 벤토 그리드.",
  ],
  confusables: [
    { slug: "bento-grid", diff: "벤토 그리드는 가로·세로 칸을 맞춰 몇 개 타일만 크게 키운 한 장의 구성이다. 마소너리는 같은 폭 카드가 높이만 달라 가로줄 없이 엇갈려 쌓인다." },
    { slug: "card-grid", diff: "카드 그리드는 줄마다 높이를 맞춰 빈칸이 생겨도 가로줄이 반듯하다. 마소너리는 가로줄을 버리고 세로 빈틈을 없앤다." },
    { slug: "magazine-layout", diff: "매거진 레이아웃은 편집자가 기사마다 자리·크기를 정한 지면이다. 마소너리는 같은 폭 카드를 자동으로 가장 짧은 단에 채운다." },
    { slug: "grid-system", diff: "그리드 시스템은 단·간격·여백으로 정렬 기준선을 만드는 설계 틀이다. 마소너리는 그 단을 쓰되 가로 기준선(줄)을 일부러 맞추지 않는 배치 하나다." },
    { slug: "image-gallery", diff: "이미지 갤러리는 사진 모음 부품이고, 마소너리는 그 사진들을 엇갈려 쌓는 배치 방법 중 하나다." },
  ],
  prompts: {
    ko: "사진 모음을 마소너리로 배치해 줘. 폭 같은 카드 3단(768px보다 좁으면 2단), 간격 12px, 카드 높이는 사진 비율 그대로. 왼쪽→오른쪽 순서를 지키게 가장 짧은 단에 다음 카드를 붙이고, display: grid-lanes를 지원하면 그걸 쓰고 아니면 같은 순서의 자바스크립트 배치로 대신해 줘.",
    en: "Lay out the photo collection as a masonry layout: three equal-width columns (two below 768px), 12px gaps, each card keeping its photo's aspect ratio. Place each next card in the currently shortest column so left-to-right order is kept; use display: grid-lanes where supported and fall back to a JavaScript placement with the same order.",
    wrong: [
      { text: "핀터레스트처럼 카드 그리드로 해 줘", slug: "card-grid", why: "줄마다 높이를 맞춘 반듯한 격자가 나와 짧은 카드 아래에 빈칸이 생긴다." },
      { text: "벤토 그리드로 사진을 쌓아 줘", slug: "bento-grid", why: "몇 개 타일만 2칸으로 키운 도시락 모양이 나온다. 높이만 다른 같은 폭 카드면 '마소너리'." },
    ],
  },
  anatomy: {
    markup: [
      "표준(실험): display: grid-lanes; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 12px.",
      "대안: columns: 3 + 카드에 break-inside: avoid(단 순서로 채움), 또는 자바스크립트로 카드마다 가장 짧은 단에 넣기.",
      "목록이면 <ul>/<li>, 카드 하나는 <article>.",
    ],
    aria: [
      "화면 낭독기와 Tab은 문서 순서를 따른다 — 보이는 순서(왼→오)와 문서 순서가 어긋나지 않는 방식을 고른다(WCAG 1.3.2·2.4.3). columns 방식은 위→아래로 보이므로 순서가 중요한 목록에는 쓰지 않는다.",
      "그림에는 alt를 준다. 카드 높이가 그림 로딩 뒤에 바뀌면 자리가 흔들리므로 width·height(비율)를 미리 적는다.",
    ],
    keyboard: ["배치 자체에 키 조작은 없다. 카드가 링크면 Tab이 지그재그로 튀지 않는지(보이는 순서와 같은지) 확인한다."],
  },
  sources: [
    { title: "MDN — Grid lanes (masonry) layout", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Masonry_layout" },
    { title: "CSS Grid Layout Module Level 3 (W3C 초안)", url: "https://www.w3.org/TR/css-grid-3/" },
    { title: "WebKit — Help us choose the final syntax for Masonry in CSS", url: "https://webkit.org/blog/16026/css-masonry-syntax/" },
    { title: "MDN — columns", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/columns" },
    { title: "MDN — break-inside", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-inside" },
  ],
};

export default term;
