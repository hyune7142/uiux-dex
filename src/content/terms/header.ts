import type { Term } from "../schema";

const term: Term = {
  slug: "header",
  nameKo: "헤더",
  nameEn: "Header (site header)",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["사이트 헤더", "상단 바", "상단 메뉴", "글로벌 내비게이션", "GNB", "header", "site header", "top bar", "navbar", "nav bar", "global header"],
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
    { slug: "toolbar", diff: "툴바는 지금 편집하는 내용에 쓸 도구를 모은 막대다. 헤더는 사이트 맨 위의 로고·메뉴 줄로 다른 페이지로 이동시킨다." },
    { slug: "navigation-bar", diff: "내비게이션 바(상단 앱 바)는 앱 화면마다 제목·뒤로 가기·동작이 바뀌는 줄이다. 헤더는 웹사이트 모든 페이지에 똑같은 로고·주 메뉴 띠다." },
    { slug: "mega-menu", diff: "메가 메뉴는 헤더의 주 메뉴 하나를 눌렀을 때 아래로 펼쳐지는 큰 링크 묶음 판이다. 헤더는 그 메뉴들이 놓인 맨 위 띠 전체다." },
    { slug: "skip-link", diff: "건너뛰기 링크는 헤더보다 앞에 숨어 있다가 Tab 첫 자리에서 나타나 헤더·메뉴를 건너 본문으로 보낸다." },
    { slug: "landmarks", diff: "랜드마크는 구역에 붙는 역할 표시다. 다른 구역 요소 안에 있지 않은 <header>가 banner 랜드마크가 된다(APG)." },
    { slug: "page-header", diff: "페이지 머리는 페이지마다 다른 그 페이지의 제목·브레드크럼·동작 영역이다(애틀래시안). 헤더는 모든 페이지에 똑같은 사이트 머리줄이다." },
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
    { title: "Carbon Design System — Global header", url: "https://carbondesignsystem.com/patterns/global-header" },
  ],
};

export default term;
