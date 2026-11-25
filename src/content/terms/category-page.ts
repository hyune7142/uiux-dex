import type { Term } from "../schema";

const term: Term = {
  slug: "category-page",
  nameKo: "카테고리 화면",
  nameEn: "Category page / Intermediary category page",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["카테고리 페이지", "분류 화면", "분류 페이지", "중간 분류 화면", "하위 분류 화면", "category page", "intermediary category page", "category landing page", "sub-category page"],
  tagline: "분류 하나의 첫 화면에서 하위 분류로 길을 안내하는 화면",
  summary:
    "상품 분류 하나(예: 주방)에 들어왔을 때 상품을 바로 늘어놓기 전에 하위 분류로 길을 안내하는 화면. 닐슨 노먼 그룹(Kate Moran, 2022)은 카테고리 화면을 '특정 상품 분류의 홈페이지 같은 것'(\"Category pages act like homepages for a particular product category\")으로 보고, 설명이나 대표 사진을 단 하위 분류 메뉴를 두며 상품 몇 개를 보여 줄 수 있다고 한다. 상품을 보려면 한 단계를 더 거쳐야 한다는 점도 짚는다. 베이마드 연구소는 사이트 계층의 처음 1~3단계에 쓰는 '중간 카테고리 화면'을 따로 부르고, 하위 분류마다 작은 사진을 달아 차이를 알게 하며 하위 분류 타일을 화면에 들어와 가장 먼저 보이게 하라고 한다. 베이마드의 구분: 카테고리 화면은 상품으로 가는 길을 돕고, 상품 목록 화면(PLP)은 상품을 훑고 거르는 곳이다.",
  usage: [
    "상품이 많아 분류가 여러 단계인 쇼핑몰의 위쪽 단계(주방 → 텀블러·냄비·접시).",
    "하위 분류마다 작은 사진 + 이름 타일을 화면 첫머리에 둔다(베이마드).",
    "닐슨 노먼 그룹은 상품을 보려면 한 단계를 더 거쳐야 하므로 전통적 카테고리 화면은 정말 필요할 때만 쓰라고 한다(\"only when they are truly necessary\") — 대개 복잡한 상품이나 하위 분류가 많은 사이트이고, 전체 메뉴에서 하위 분류로 바로 가는 링크로 건너뛰게 한다.",
  ],
  confusables: [
    { slug: "list-screen", diff: "목록 화면은 상품을 늘어놓고 거르는 곳이다. 카테고리 화면은 그 앞에서 하위 분류 타일로 어느 목록으로 갈지 고르게 한다(베이마드)." },
    { slug: "landing-page", diff: "랜딩 페이지는 사이트 전체의 첫 페이지다. 카테고리 화면은 분류 하나의 첫 화면 — 닐슨 노먼 그룹 표현으로 '그 분류의 홈페이지'다." },
    { slug: "mega-menu", diff: "메가 메뉴는 머리줄에서 펼쳐지는 큰 메뉴로 하위 분류를 한꺼번에 보인다. 카테고리 화면은 하위 분류를 사진 타일로 담은 화면 한 장이다." },
  ],
  prompts: {
    ko: "쇼핑몰 '주방' 카테고리 화면을 만들어 줘. 제목 '주방' 바로 아래에 하위 분류 타일 4개(텀블러·냄비·접시·수저, 타일마다 작은 사진과 이름, 상품 수). 타일을 누르면 그 분류의 상품 목록 화면으로 가고, 목록에서 '← 주방'으로 돌아오면 누른 타일에 초점을 돌려줘. 휴대폰에서는 타일을 2열로.",
    en: "Build a 'Kitchen' category screen for a shop: right under the 'Kitchen' heading, four subcategory tiles (Tumblers, Pots, Plates, Cutlery — each with a thumbnail, name and product count). A tile opens that subcategory's product list, and '← Kitchen' from the list returns focus to the tile that was chosen. Two columns on phones.",
    wrong: [
      { text: "주방 상품을 다 늘어놓아 줘", slug: "list-screen", why: "상품 목록 화면이 나온다. 하위 분류로 먼저 안내하려면 '카테고리 화면'이라고 말한다." },
      { text: "하위 분류는 글자 링크로만 나열해 줘", why: "베이마드는 하위 분류마다 작은 사진을 달아 차이를 알게 하라고 한다. 사진 타일로 요청한다." },
    ],
  },
  anatomy: {
    markup: [
      "<h1>(분류 이름) → 하위 분류 목록 <ul>, 항목마다 링크 하나(작은 사진 + 이름 + 상품 수).",
      "사진은 이름이 옆에 있으므로 장식이면 alt=\"\".",
    ],
    aria: [
      "이 사전의 설명: 하위 분류 목록에 aria-label(예: '주방 하위 분류')을 달면 목록 이름과 항목 수를 함께 읽어 주는 낭독기가 많다.",
      "이 사전의 체험: 목록에서 돌아오면 고른 타일로 초점을 되돌린다.",
    ],
    keyboard: ["Tab이 타일을 차례로 지나고 Enter로 들어간다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Traditional and Hybrid Category Pages", url: "https://www.nngroup.com/articles/category-pages/" },
    { title: "Baymard Institute — Ecommerce Category Pages: Definition, Usage, & Design Tips", url: "https://baymard.com/blog/ecommerce-category-page" },
  ],
};

export default term;
