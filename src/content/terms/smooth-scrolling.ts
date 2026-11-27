import type { Term } from "../schema";

const term: Term = {
  slug: "smooth-scrolling",
  nameKo: "부드러운 스크롤",
  nameEn: "Smooth scrolling",
  category: "motion",
  subcategory: "scroll",
  aliases: ["스무스 스크롤", "부드럽게 스크롤", "미끄러지는 스크롤", "smooth scrolling", "smooth scroll", "scroll-behavior", "scroll-behavior: smooth"],
  tagline: "앵커·버튼으로 이동할 때 순간이 아니라 미끄러지듯",
  summary:
    "링크·버튼·스크립트로 스크롤 위치를 바꿀 때 순간 이동 대신 미끄러지듯 옮기는 것. MDN scroll-behavior: smooth면 스크롤 상자가 브라우저가 정한 이징과 시간으로 부드럽게 스크롤되고, 브라우저는 플랫폼 관례가 있으면 따라야 한다. W3C CSSOM View: 동작이 smooth면 부드러운 스크롤을, 아니면 즉시 스크롤을 하고, behavior: \"instant\"는 늘 즉시 스크롤한다.",
  usage: [
    "목차·'맨 위로' 버튼처럼 같은 페이지 안에서 위치를 옮길 때, 어디로 갔는지 따라가 보게.",
    "CSS로 html { scroll-behavior: smooth } 한 줄, 스크립트는 scrollTo({ behavior: \"smooth\" })(MDN·W3C).",
    "속도·곡선은 정할 수 없다 — 브라우저가 정한다(MDN).",
    "움직임 줄이기 설정에서는 즉시 이동으로 바꾼다(이 사전의 설명 — 이번에 읽은 MDN·W3C 원문에는 이 관계가 없다).",
  ],
  confusables: [
    { slug: "back-to-top", diff: "맨 위로 버튼은 컴포넌트이고, 부드러운 스크롤은 그 버튼을 눌렀을 때 올라가는 방식이다." },
    { slug: "table-of-contents", diff: "목차는 같은 페이지 구역으로 가는 링크 묶음이고, 부드러운 스크롤은 그 링크를 눌렀을 때 미끄러지듯 이동하게 하는 설정이다." },
    { slug: "scroll-snap", diff: "스크롤 스냅은 멈출 자리를 칸에 맞추고, 부드러운 스크롤은 프로그램으로 옮길 때 움직이는 방식이다." },
  ],
  prompts: {
    ko: "목차 링크를 누르면 해당 제목까지 부드럽게 스크롤되게 해 줘: html에 scroll-behavior: smooth, 고정 머리 높이만큼 scroll-padding-top. @media (prefers-reduced-motion: reduce)에서는 scroll-behavior: auto로 바로 이동하게 해 줘.",
    en: "Make table-of-contents links scroll smoothly to their headings: scroll-behavior: smooth on html and scroll-padding-top equal to the sticky header height. Under prefers-reduced-motion: reduce, use scroll-behavior: auto to jump instantly.",
    wrong: [
      { text: "스크롤을 부드럽게 해 줘", slug: "inertia", why: "손으로 굴리는 스크롤 자체에 관성·감속을 붙이는 라이브러리를 넣을 수 있다. 링크·버튼 이동만 부드럽게면 'scroll-behavior: smooth'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["html { scroll-behavior: smooth; } 또는 element.scrollTo({ top, behavior: \"smooth\" }). 즉시 이동은 behavior: \"instant\"(W3C)."],
    aria: ["이동한 뒤 초점도 목적지로 옮겨야 키보드·화면 낭독기 사용자가 따라온다(이 사전의 설명)."],
    keyboard: ["Enter로 링크를 따라가면 같은 방식으로 이동한다."],
  },
  sources: [
    { title: "MDN — scroll-behavior", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scroll-behavior" },
    { title: "W3C — CSSOM View Module", url: "https://www.w3.org/TR/cssom-view-1/" },
  ],
};

export default term;
