import type { Term } from "../schema";

const term: Term = {
  slug: "header",
  nameKo: "헤더",
  nameEn: "Header (site header)",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["사이트 헤더", "상단 바", "상단 메뉴", "글로벌 내비게이션", "GNB", "header", "site header", "top bar", "navbar", "nav bar"],
  tagline: "로고·메뉴가 있는, 모든 페이지 맨 위의 공통 띠",
  summary: "모든 페이지 맨 위에 똑같이 붙는 띠. 로고(홈으로 가기), 주요 메뉴, 검색·로그인 같은 공통 기능을 담는다.",
  usage: [
    "어느 페이지에서든 홈과 주요 메뉴로 돌아갈 수 있게 할 때.",
    "메뉴가 많으면 넓은 화면에서는 펼쳐 두고, 좁은 화면에서는 햄버거 버튼 + 드로어로 접는다.",
    "스크롤해도 위에 붙어 있게 하면 '고정 헤더'라고 따로 부른다.",
  ],
  confusables: [
    { slug: "hero", diff: "헤더는 모든 페이지에 공통인 얇은 띠, 히어로는 그 아래 페이지마다 다른 큰 첫 구역이다." },
    { slug: "banner", diff: "헤더는 늘 있는 로고·메뉴 영역, 배너는 상황에 따라 나타나는 안내 띠다." },
    { slug: "sticky-header", diff: "고정 헤더는 스크롤해도 화면 위에 붙어 있는 헤더다. 헤더 자체는 붙어 있지 않아도 된다." },
    { slug: "footer", diff: "푸터는 페이지 맨 아래에서 연락처·약관·사이트 지도처럼 찾으러 오는 정보를 담는다. 헤더는 맨 위에서 로고·주 메뉴를 담는다." },
  ],
  prompts: {
    ko: "모든 페이지 맨 위에 공통 헤더를 만들어 줘. 왼쪽 로고(홈 링크), 가운데 <nav aria-label=\"주요 메뉴\"> 메뉴 3개, 오른쪽 로그인 버튼. 지금 페이지 메뉴는 aria-current=\"page\"로 표시하고, <header> 요소를 <main> 밖에 둬서 배너 영역으로 인식되게 해 줘.",
    en: "Add a shared site header to every page: logo (home link) on the left, a <nav aria-label=\"Main\"> with three links in the middle, and a sign-in button on the right. Mark the current page with aria-current=\"page\", and place the <header> outside <main> so it is exposed as the banner landmark.",
    wrong: [
      { text: "맨 위에 배너 만들어 줘", slug: "banner", why: "안내 띠나 광고 띠가 나온다. 로고·메뉴 영역이면 헤더." },
      { text: "메인 상단 크게 꾸며 줘", slug: "hero", why: "첫 화면의 큰 소개 구역(히어로)이 만들어진다." },
    ],
  },
  anatomy: {
    markup: ["<body> 바로 아래(<main> 밖)의 <header>. 안에 로고 링크, <nav>, 공통 버튼.", "<article>·<section> 안의 <header>는 그 구역의 머리말이지 사이트 헤더가 아니다."],
    aria: ["<main> 밖의 <header>는 자동으로 'banner' 랜드마크가 된다 — 화면 낭독기로 바로 이동할 수 있다.", "지금 페이지 링크에 aria-current=\"page\"."],
    keyboard: ["페이지마다 Tab 첫 순서가 헤더라 길어지면 '본문 바로가기' 링크를 맨 앞에 둔다."],
  },
  sources: [
    { title: "MDN — <header>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/header" },
    { title: "WAI-ARIA APG — Landmark Regions", url: "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/" },
    { title: "W3C WAI Tutorials — Page Regions", url: "https://www.w3.org/WAI/tutorials/page-structure/regions/" },
  ],
};

export default term;
