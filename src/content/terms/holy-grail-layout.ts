import type { Term } from "../schema";

const term: Term = {
  slug: "holy-grail-layout",
  nameKo: "성배 레이아웃",
  nameEn: "Holy grail layout",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["홀리 그레일", "홀리그레일", "성배", "3단 레이아웃", "세 단 레이아웃", "holy grail", "holy grail layout", "three column layout", "헤더 푸터 3단"],
  tagline: "헤더·푸터 사이에 메뉴 | 본문 | 보조 세 단",
  summary:
    "맨 위 헤더, 맨 아래 푸터, 그 사이에 왼쪽 메뉴 · 가운데 본문 · 오른쪽 보조 칸 세 단을 두는 전체 페이지 틀. 양옆 단은 폭을 고정하고 가운데 본문만 늘어나며, 본문이 짧아도 푸터는 화면 아래에 붙는다. 널리 쓰이면서도 만들기가 매우 어려워 '성배(Holy Grail)'라 불렸다(매슈 러빈, A List Apart 2006 — 문서 순서에서 본문을 먼저 두는 것도 목표였다). 지금은 CSS Grid의 grid-template-areas 몇 줄로 만든다.",
  usage: [
    "문서 사이트(왼쪽 목차 · 본문 · 오른쪽 이 페이지 목차), 쇼핑몰 목록(왼쪽 거르기 · 상품 · 오른쪽 광고)처럼 본문 양옆에 늘 보조 정보가 있는 넓은 화면.",
    "좁은 화면에서는 문서 순서대로 한 단으로 쌓고, 메뉴는 접거나 드로어로 옮긴다.",
    "보조 칸이 없으면 두 단 사이드바 레이아웃으로 충분하다.",
  ],
  confusables: [
    { slug: "sidebar-layout", diff: "사이드바 레이아웃은 메뉴 띠 하나 + 본문의 두 칸이다. 성배 레이아웃은 헤더·푸터와 양옆 단 둘까지 갖춘 다섯 구역의 페이지 틀이다." },
    { slug: "footer", diff: "푸터는 페이지 맨 아래 구역 하나다. 성배 레이아웃은 푸터를 포함한 페이지 전체의 틀이며, 본문이 짧아도 푸터를 화면 아래에 붙이는 것이 조건이다." },
    { slug: "sticky-footer", diff: "스티키 푸터(Pancake Stack)는 머리·본문·푸터 세 줄만으로 푸터를 화면 아래에 붙인다. 성배 레이아웃은 거기에 양옆 단을 더한 틀이다(web.dev)." },
  ],
  prompts: {
    ko: "문서 사이트를 성배 레이아웃으로 만들어 줘. CSS Grid의 grid-template-areas로 \"header header header\" \"nav main aside\" \"footer footer footer\", 양옆 단은 220px 고정, 가운데는 1fr, 전체 높이는 min-height: 100dvh로 본문이 짧아도 푸터가 아래에 붙게. 900px보다 좁으면 문서 순서(header → nav → main → aside → footer)대로 한 단으로 쌓고 nav는 접어 둬. header·nav·main·aside·footer 요소를 써.",
    en: "Build the docs site with a holy grail layout: CSS Grid with grid-template-areas \"header header header\" \"nav main aside\" \"footer footer footer\", fixed 220px side columns, a 1fr center and min-height: 100dvh so the footer stays at the bottom even with short content. Below 900px stack everything in source order (header → nav → main → aside → footer) and collapse the nav. Use header, nav, main, aside and footer elements.",
    wrong: [
      { text: "3단 그리드 만들어 줘", slug: "grid-system", why: "같은 폭 세 단의 격자만 나온다. 헤더·푸터와 고정 폭 양옆 단이 필요하면 '성배 레이아웃'." },
      { text: "왼쪽 사이드바 레이아웃으로 해 줘", slug: "sidebar-layout", why: "메뉴 + 본문 두 칸만 나와 오른쪽 보조 칸과 페이지 전체 틀이 빠진다." },
    ],
  },
  anatomy: {
    markup: [
      "<body> 안에 <header> <nav> <main> <aside> <footer>. 감싸는 요소에 display: grid; grid-template-columns: 220px 1fr 220px; grid-template-rows: auto 1fr auto; min-height: 100dvh.",
      "grid-template-areas로 자리를 정하면 좁은 화면용 배치는 areas 한 줄만 바꾸면 된다.",
    ],
    aria: [
      "이 다섯 요소가 곧 랜드마크(banner·navigation·main·complementary·contentinfo)가 되어 화면 낭독기로 구역을 건너뛸 수 있다.",
      "main은 페이지에 하나만. 문서 순서와 보이는 순서가 너무 다르면 키보드 사용자가 헷갈린다 — 본문을 먼저 두는 순서를 쓴다면 '본문 바로가기'와 함께 확인한다.",
    ],
    keyboard: ["배치 자체에 키 조작은 없다. Tab이 헤더 → 메뉴 → 본문 → 보조 → 푸터로 보이는 순서대로 가는지 확인한다(WCAG 2.4.3)."],
  },
  sources: [
    { title: "A List Apart — In Search of the Holy Grail (Matthew Levine, 2006)", url: "https://alistapart.com/article/holygrail/" },
    { title: "MDN — Realizing common layouts using grids", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Realizing_common_layouts_using_grids" },
    { title: "MDN — grid-template-areas", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-template-areas" },
    { title: "WAI-ARIA APG — Landmark Regions", url: "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/" },
  ],
};

export default term;
