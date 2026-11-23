import type { Term } from "../schema";

const term: Term = {
  slug: "meatball-menu",
  nameKo: "미트볼 메뉴",
  nameEn: "Meatball menu",
  category: "components",
  subcategory: "action",
  aliases: ["미트볼", "미트볼 버튼", "가로 점 세 개", "점 세 개 가로", "meatball", "meatball menu", "more horizontal", "⋯"],
  tagline: "가로 점 세 개(⋯)로 더보기 동작을 여는 버튼",
  summary: "가로로 놓인 점 세 개(⋯) 모양의 버튼. 케밥 메뉴와 역할이 같고 모양만 가로다 — 누르면 그 대상에 쓸 더보기 동작 메뉴가 열린다.",
  usage: [
    "카드 머리줄·게시글 위쪽처럼 가로 공간이 넉넉한 곳의 더보기.",
    "한 화면 안에서는 케밥(세로)과 미트볼(가로) 중 하나로 통일한다 — 섞으면 다른 기능처럼 보인다.",
    "아이콘뿐이라 '더보기' 이름(aria-label)을 꼭 붙인다.",
  ],
  confusables: [
    { slug: "kebab-menu", diff: "미트볼은 가로 점 세 개(⋯), 케밥은 세로 점 세 개(⋮). 역할은 같고 모양만 다르다." },
    { slug: "menu-button", diff: "미트볼 메뉴는 가로 점 세 개 아이콘 모양의 메뉴 버튼이다. 키보드 규칙은 메뉴 버튼과 같다." },
  ],
  prompts: {
    ko: "게시글 카드 오른쪽 위에 미트볼 메뉴(가로 점 세 개 ⋯) 버튼을 달아 줘. aria-label=\"게시글 더보기\", 누르면 '수정·공유·신고' 메뉴가 열리고, WAI-ARIA 메뉴 버튼 패턴의 키보드 동작을 따라 줘.",
    en: "Add a meatball menu (horizontal three dots ⋯) button at the top-right of the post card, with aria-label=\"More post options\". It opens an 'Edit / Share / Report' menu and follows the WAI-ARIA menu button keyboard behavior.",
    wrong: [
      { text: "점 세 개 메뉴", slug: "kebab-menu", why: "세로(케밥)로 나오기 쉽다. 가로가 필요하면 '미트볼(가로 점 세 개)'이라고 말한다." },
      { text: "더보기 아이콘만 넣어 줘", slug: "menu-button", why: "눌러도 아무것도 안 열리는 장식 아이콘이 나올 수 있다. 메뉴 버튼 동작까지 말한다." },
    ],
  },
  anatomy: {
    markup: ["<button aria-label=\"더보기\" aria-haspopup=\"menu\" aria-expanded> — 아이콘(⋯)은 aria-hidden.", "열리는 목록은 role=\"menu\"·\"menuitem\"."],
    aria: ["이름이 필요하다. 같은 화면의 여러 미트볼은 '게시글 더보기'처럼 대상을 넣는다."],
    keyboard: ["메뉴 버튼과 같다: Enter·Space·↓로 열고 ↑/↓로 이동, Esc로 닫으면 버튼으로 초점."],
  },
  sources: [
    { title: "WAI-ARIA APG — Menu Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/" },
    { title: "Nielsen Norman Group — Designing Effective Contextual Menus", url: "https://www.nngroup.com/articles/contextual-menus/" },
  ],
};

export default term;
