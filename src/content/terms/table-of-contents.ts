import type { Term } from "../schema";

const term: Term = {
  slug: "table-of-contents",
  nameKo: "목차",
  nameEn: "Table of contents",
  category: "components",
  subcategory: "navigation",
  aliases: ["페이지 목차", "이 페이지 목차", "글 목차", "TOC", "스크롤 스파이", "현재 위치 목차", "table of contents", "on this page", "in-page navigation", "scrollspy", "scroll spy"],
  tagline: "긴 글의 제목들로 건너뛰고, 지금 읽는 곳을 강조하는 링크 목록",
  summary:
    "긴 글·문서의 소제목을 링크로 모아 눌러서 그 구역으로 바로 건너뛰게 하는 목록. 문서 사이트에서는 오른쪽에 '이 페이지에서' 목록으로 붙어 있고, 스크롤하면 지금 읽고 있는 구역의 링크를 강조한다(스크롤 스파이). 링크는 <a href=\"#구역id\">라 주소가 바뀌어 공유·뒤로 가기가 되고, 고정 헤더가 있으면 scroll-margin-top으로 제목이 가려지지 않게 한다. 지금 구역 강조는 IntersectionObserver로 화면에 들어온 제목을 보고 정한다.",
  usage: [
    "소제목이 4개 넘는 긴 글·도움말·약관·문서 페이지.",
    "넓은 화면은 옆에 늘 붙여 두고, 좁은 화면은 글 맨 위에 접을 수 있는 목차로.",
    "지금 구역 강조는 색 + 굵기 + 옆 막대로. 목차는 제목 단계(h2·h3) 두 단계까지만.",
  ],
  confusables: [
    { slug: "side-navigation", diff: "사이드 내비게이션은 다른 페이지·구역으로 이동하는 사이트 메뉴다. 목차는 지금 페이지 안의 제목들로 건너뛴다." },
    { slug: "link", diff: "링크는 이동 요소 하나다. 목차는 같은 페이지 구역으로 가는 링크(#id)를 제목 순서대로 모은 목록이고, 지금 읽는 곳을 따라 강조가 움직인다." },
    { slug: "back-to-top", diff: "맨 위로 버튼은 어디서든 맨 위 한 곳으로만 돌아간다. 목차는 원하는 구역 어디로든 건너뛴다." },
    { slug: "smooth-scrolling", diff: "부드러운 스크롤은 목차 링크를 눌렀을 때 미끄러지듯 이동하게 하는 설정(scroll-behavior: smooth)이다." },
  ],
  prompts: {
    ko: "도움말 글 오른쪽에 '이 페이지에서' 목차를 만들어 줘. 글의 h2를 <nav aria-label=\"이 페이지 목차\"> 안 <a href=\"#id\"> 목록으로, 스크롤하면 IntersectionObserver로 지금 읽는 구역 링크에 aria-current=\"true\"와 파란 막대. 고정 헤더에 제목이 가리지 않게 h2에 scroll-margin-top: 72px, 움직임 줄이기면 부드러운 스크롤을 꺼 줘.",
    en: "Add an 'On this page' table of contents to the right of the help article: the article's h2s as <a href=\"#id\"> links inside <nav aria-label=\"On this page\">. While scrolling, use IntersectionObserver to give the current section's link aria-current=\"true\" and a blue bar. Set scroll-margin-top: 72px on h2s so the sticky header doesn't cover them, and disable smooth scrolling under reduced motion.",
    wrong: [
      { text: "옆에 메뉴 붙여 줘", slug: "side-navigation", why: "다른 페이지로 가는 사이트 메뉴가 나온다. 이 글 안의 제목으로 건너뛰면 '목차(on this page)'." },
      { text: "위로 가기 버튼 넣어 줘", slug: "back-to-top", why: "맨 위 한 곳으로만 간다. 구역마다 건너뛰려면 목차." },
    ],
  },
  anatomy: {
    markup: [
      "<nav aria-label=\"이 페이지 목차\"> > <ol|ul> > <a href=\"#제목id\">. 제목마다 id.",
      "고정 헤더가 있으면 제목에 scroll-margin-top. 부드러운 스크롤은 움직임 줄이기에서 끈다.",
    ],
    aria: [
      "지금 읽는 구역 링크에 aria-current=\"true\"(같은 페이지 안 위치라 page 대신 true나 location).",
      "링크를 누르면 브라우저가 그 제목으로 초점을 옮긴다(제목에 tabindex=\"-1\"이 필요한 경우도).",
    ],
    keyboard: ["Tab으로 링크를 지나고 Enter로 그 구역으로 건너뛴다. 화살표 조작은 만들지 않는다."],
  },
  sources: [
    { title: "MDN — Intersection Observer API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API" },
    { title: "MDN — scroll-margin-top", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-margin-top" },
    { title: "MDN — aria-current", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current" },
    { title: "MDN — <nav>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav" },
  ],
};

export default term;
