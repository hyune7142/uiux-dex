import type { Term } from "../schema";

const term: Term = {
  slug: "sticky-header",
  nameKo: "고정 헤더",
  nameEn: "Sticky header",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["스티키 헤더", "고정 상단 바", "상단 고정", "sticky header", "fixed header", "sticky nav", "position sticky", "따라다니는 헤더", "partially persistent header"],
  tagline: "스크롤해도 화면 위에 붙어 따라오는 헤더",
  summary: "스크롤해도 화면 맨 위에 붙어 있는 헤더. 긴 페이지에서도 메뉴·검색에 바로 닿을 수 있지만, 화면 높이를 차지하고 초점이 간 요소를 가릴 수 있다.",
  usage: [
    "긴 목록·문서에서 검색이나 주요 메뉴를 늘 써야 할 때.",
    "높이는 낮게. 휴대폰에서는 화면을 많이 먹으므로 아래로 스크롤하면 숨고 위로 스크롤하면 나타나게 하기도 한다.",
    "앵커 링크·키보드 초점이 헤더 밑에 가려지지 않게 scroll-padding-top을 헤더 높이만큼 준다(WCAG 2.4.11).",
  ],
  confusables: [
    { slug: "header", diff: "고정 헤더는 스크롤해도 위에 붙어 있는 헤더다. 그냥 헤더는 스크롤하면 함께 올라가 사라진다." },
    { slug: "bottom-tab-bar", diff: "하단 탭바는 화면 아래에 고정된 앱 메뉴, 고정 헤더는 위에 고정된 사이트 헤더다." },
    { slug: "sticky-footer", diff: "스티키 푸터는 이름과 달리 스크롤을 따라다니지 않는다 — 내용이 짧을 때만 화면 바닥에 닿아 있다(MDN). 고정 헤더는 스크롤해도 화면 위에 붙어 있다." },
    { slug: "safe-area", diff: "안전 영역은 고정 헤더의 글이 노치·상태 표시줄에 가리지 않게 띄우는 거리이고, 고정 헤더는 그 안에 붙어 있는 띠다." },
    { slug: "sticky-section-header", diff: "목록 구역 고정 머리는 목록 안 묶음 제목이 그 묶음 동안만 붙어 있는 것이고, 고정 헤더는 페이지 맨 위 머리줄이 붙어 있는 것이다. 컴포즈의 stickyHeader는 목록 구역 고정 머리 쪽이다." },
  ],
  prompts: {
    ko: "사이트 헤더를 고정 헤더로 바꿔 줘. position: sticky; top: 0으로 스크롤해도 위에 붙게 하고, 높이는 56px, 아래 내용과 겹칠 때 구분되게 아래쪽에 얇은 선. 앵커 이동·초점이 헤더에 가려지지 않게 html에 scroll-padding-top: 56px를 줘.",
    en: "Make the site header sticky: position: sticky; top: 0, 56px tall, with a thin bottom border to separate it from content scrolling underneath. Add scroll-padding-top: 56px on html so anchor jumps and focused elements aren't hidden behind it.",
    wrong: [
      { text: "헤더를 위에 고정해 줘", why: "position: fixed로 만들어 아래 내용이 헤더 밑에 깔려 시작 부분이 가려질 수 있다. 'sticky'와 여백까지 말한다." },
      { text: "헤더 만들어 줘", slug: "header", why: "스크롤하면 사라지는 일반 헤더가 나온다. 붙어 있게 하려면 '고정 헤더'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["<header>에 position: sticky; top: 0 — 문서 흐름 안에 자리를 차지해 아래 내용을 가리지 않는다(fixed와 다름).", "html { scroll-padding-top: 헤더 높이 } 로 앵커·초점이 가려지지 않게."],
    aria: ["헤더 자체는 일반 헤더와 같다(<main> 밖이면 banner 랜드마크).", "초점 받은 요소가 헤더에 가려지면 안 된다(WCAG 2.4.11 초점 가려지지 않음)."],
    keyboard: ["키 조작은 일반 헤더와 같다. Tab으로 아래 내용을 옮겨 갈 때 초점 요소가 헤더 뒤로 숨지 않는지 확인한다."],
  },
  sources: [
    { title: "MDN — position", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position" },
    { title: "MDN — scroll-padding-top", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-padding-top" },
    { title: "WCAG 2.2 — Understanding 2.4.11 Focus Not Obscured (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html" },
    { title: "Nielsen Norman Group — Sticky Headers: 5 Ways to Make Them Better", url: "https://www.nngroup.com/articles/sticky-headers/" },
  ],
};

export default term;
