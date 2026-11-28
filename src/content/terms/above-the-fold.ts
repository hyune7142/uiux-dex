import type { Term } from "../schema";

const term: Term = {
  slug: "above-the-fold",
  nameKo: "폴드 위",
  nameEn: "Above the fold",
  category: "layout-patterns",
  subcategory: "layout-foundation",
  aliases: ["첫 화면", "폴드", "페이지 폴드", "스크롤 없이 보이는 곳", "스크롤 전 화면", "above the fold", "below the fold", "page fold", "the fold"],
  tagline: "스크롤하지 않고 처음 보이는 화면 높이까지",
  summary:
    "페이지를 열었을 때 스크롤하지 않고 보이는 부분. 그 아래 경계선이 '폴드'다. NN/g: 신문 용어에서 빌려 온 말로 스크롤 없이 웹페이지에서 보이는 것을 가리키며, 기기마다 위치는 달라도 '폴드는 여전히 있고 여전히 통한다'. web.dev: 페이지를 열고 스크롤하기 전에 보는 모든 내용 — 기기·화면 크기가 많아 정해진 픽셀 높이는 없다.",
  usage: [
    "무엇을 하는 페이지인지와 핵심 행동은 폴드 위에 둔다 — NN/g 스크롤 막대 글: 중요한 정보는 폴드 위에.",
    "폴드는 한 줄이 아니다: 반응형 페이지에는 기기별로 폴드가 여러 개 있다(NN/g).",
    "폴드 위 내용에 필요한 CSS만 먼저 넣어 첫 표시를 앞당긴다(web.dev 'critical CSS').",
    "폴드 바로 아래가 잘려 보이면 아래에 더 있다는 단서가 된다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "hero", diff: "히어로는 페이지 맨 위의 큰 제목·버튼 구역(무엇)이고, 폴드 위는 스크롤 없이 보이는 높이(어디까지)다. 히어로가 폴드 위를 다 차지할 수도, 일부만 차지할 수도 있다." },
    { slug: "landing-page", diff: "랜딩 페이지는 페이지 한 장 전체이고, 폴드 위는 그 페이지에서 스크롤 전에 보이는 윗부분이다." },
  ],
  prompts: {
    ko: "상품 소개 페이지에서 폴드 위(390×844, 1440×900 첫 화면)에 제품 이름·한 줄 설명·'구매하기' 버튼이 다 보이게 배치해 줘. 이미지는 그보다 작게, 아래 내용이 살짝 보이게 해서 스크롤할 게 있다는 걸 알게 해 줘.",
    en: "On the product page, make the product name, a one-line description and the 'Buy' button all visible above the fold (first screen at 390×844 and 1440×900). Keep the image smaller than that and let the next section peek in so people know there is more to scroll.",
    wrong: [
      { text: "히어로 크게 만들어 줘", slug: "hero", why: "히어로가 화면을 꽉 채워 정작 버튼이 폴드 아래로 밀릴 수 있다. '폴드 위에 버튼까지 보이게'라고 높이 기준을 함께 말한다." },
      { text: "첫 화면 높이를 100vh로", why: "휴대폰 주소 막대 때문에 100vh가 보이는 높이보다 클 수 있고, 폴드는 기기마다 다르다. 어떤 기기 크기에서 무엇이 보여야 하는지로 말한다(이 사전의 설명)." },
    ],
  },
  anatomy: {
    markup: ["폴드는 마크업이 아니라 보는 화면 높이다. 문서 순서대로 중요한 것을 먼저 둔다(이 사전의 설명)."],
    aria: ["ARIA와 관계없다. 화면 낭독기 사용자는 폴드와 관계없이 처음부터 읽으므로 제목 구조가 그대로 순서가 된다(이 사전의 설명)."],
    keyboard: ["키보드 조작은 없다. Tab 첫 몇 번 안에 핵심 행동에 닿게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "NN/g — The Fold Manifesto: Why the Page Fold Still Matters", url: "https://www.nngroup.com/articles/page-fold-manifesto/" },
    { title: "web.dev — Extract critical CSS", url: "https://web.dev/articles/extract-critical-css" },
    { title: "NN/g — Scrolling and Scrollbars", url: "https://www.nngroup.com/articles/scrolling-and-scrollbars/" },
  ],
};

export default term;
