import type { Term } from "../schema";

const term: Term = {
  slug: "search-results",
  nameKo: "검색 결과 화면",
  nameEn: "Search results page",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["검색 결과", "검색 결과 페이지", "검색결과", "SERP", "search results", "search results page", "results page", "검색 범위", "no results page"],
  tagline: "검색어로 찾은 것을 개수와 함께 보여 주는 화면",
  summary:
    "검색어를 넣고 찾았을 때 결과를 보여 주는 화면. 카본 디자인 시스템의 검색 패턴은 기본 검색을 하면 따로 된 결과 화면으로 가고, 결과가 없을 때도 결과 수를 언제나 보이며, 결과가 없으면 다음 행동과 찾는 데 도움이 될 제안을 주고, 결과를 좁히는 거르기를 고를 수 있게 한다. 범위(분류) 검색을 두면 한 번에 하나만 고르되 '전체'를 늘 넣는다. 베이마드 연구소는 결과 화면의 배치가 결과를 쓰기 쉬운지를 크게 좌우한다며, 좋은 배치는 사용자가 결과와 그 질을 먼저 가늠하게 한다고 한다 — 좋은 결과가 나왔는지, 다시 찾아야 하는지. 애플 HIG는 지금 무엇을 찾고 있는지(검색 범위)를 분명히 보이라고 한다.",
  usage: [
    "사이트·앱 전체 검색, 쇼핑몰 상품 검색, 도움말 검색의 결과.",
    "결과 수를 늘 보이고(0개도), 범위 검색이면 범위마다 결과 수를 붙인다(카본). 지금 범위를 자리 표시 글·범위 막대·제목으로 드러낸다(애플 HIG).",
    "결과가 없으면 다음 행동과 제안을 준다(카본) — 철자 확인, 범위를 '전체'로 넓히기 같은 버튼.",
  ],
  confusables: [
    { slug: "search-field", diff: "검색창은 검색어를 넣는 입력 칸 하나다. 검색 결과 화면은 그 칸으로 찾은 뒤 나오는 화면 전체(결과 수·거르기·결과 목록·결과 없음 안내)다." },
    { slug: "empty-state", diff: "빈 상태는 보여 줄 것이 없을 때의 안내 화면이다. 검색 결과 0개일 때 결과 화면 안에 빈 상태를 쓰고, 카본은 거기에 다음 행동과 제안을 주라고 한다." },
    { slug: "list-screen", diff: "목록 화면은 분류·메뉴로 들어온 정해진 목록이다. 검색 결과 화면은 검색어에 따라 바뀌는 목록이라 검색어·결과 수·결과 없음 안내가 붙는다." },
    { slug: "filter-panel", diff: "필터 패널은 결과를 색·가격 같은 기준으로 더 좁히는 영역이다. 검색 결과 화면은 검색어로 찾은 결과를 보여 주는 화면 전체로, 그 안에 필터 패널이 들어가기도 한다." },
  ],
  prompts: {
    ko: "검색 결과 화면을 만들어 줘. 위에 검색창(검색어가 채워진 채)과 범위 선택(전체·상품·도움말 — 범위마다 개수), 그 아래 '‘텀블러’ 결과 3개'. 결과가 0개면 '‘텀블르’ 결과 0개'와 '철자를 확인하거나 범위를 넓혀 보세요', '전체에서 찾기' 버튼. 결과 수가 바뀌면 화면 낭독기에도 읽어 줘.",
    en: "Build a search results screen: the search field (with the query filled in) and a scope selector (All, Products, Help — each with its count) at the top, then 'Results for “tumbler”: 3'. With zero results show 'Results for “tumblr”: 0', 'Check the spelling or widen the scope' and a 'Search everything' button. Announce result count changes to screen readers.",
    wrong: [
      { text: "검색창 하나 만들어 줘", slug: "search-field", why: "입력 칸만 나온다. 찾은 뒤 보이는 결과 수·거르기·결과 없음 안내까지 필요하면 '검색 결과 화면'이라고 말한다." },
      { text: "결과가 없으면 아무것도 보이지 마", slug: "empty-state", why: "카본은 결과가 없을 때도 결과 수를 보이고 다음 행동을 제안하라고 한다." },
    ],
  },
  anatomy: {
    markup: [
      "<search>(또는 role=\"search\") 안 검색 <form> → 결과 수·검색어를 담은 제목 → 거르기·범위 → 결과 <ol>/<ul>.",
      "결과가 없으면 같은 자리에 검색어 + 제안 + 다음 행동 버튼.",
    ],
    aria: [
      "이 사전의 체험: 결과 수를 role=\"status\"로 읽어 준다(검색할 때마다).",
      "범위 선택에는 '검색 범위' 라벨을 붙인다.",
    ],
    keyboard: ["검색창에서 Enter로 찾는다. Tab이 범위 → 결과 링크 순서로 지난다."],
  },
  sources: [
    { title: "Carbon Design System — Search pattern", url: "https://carbondesignsystem.com/building-blocks/core/patterns/search" },
    { title: "Baymard Institute — Search Results Page design examples", url: "https://baymard.com/ecommerce-design-examples/33-search-results-page" },
    { title: "Apple HIG — Searching", url: "https://developer.apple.com/design/human-interface-guidelines/searching" },
    { title: "Baymard Institute — 5 Proven UX Strategies For “No Results” Pages", url: "https://baymard.com/blog/no-results-page" },
  ],
};

export default term;
