import type { Term } from "../schema";

const term: Term = {
  slug: "kebab-menu",
  nameKo: "케밥 메뉴",
  nameEn: "Kebab menu",
  category: "components",
  subcategory: "action",
  aliases: ["케밥", "케밥 버튼", "점 세 개 메뉴", "세로 점 세 개", "더보기 버튼", "kebab", "kebab menu", "more button", "⋮"],
  tagline: "세로 점 세 개(⋮)로 그 항목의 더보기 동작을 여는 버튼",
  summary: "세로로 놓인 점 세 개(⋮) 모양의 버튼. 목록의 한 항목이나 카드에 붙어, 누르면 그 대상에 쓸 동작(이름 바꾸기·삭제 등) 메뉴가 열린다.",
  usage: [
    "목록·카드마다 동작이 여럿 있는데 버튼을 늘어놓으면 복잡할 때.",
    "아이콘만 있으므로 '더보기'처럼 이름을 꼭 붙인다(aria-label).",
    "자주 쓰는 동작까지 숨기면 찾기 어렵다 — 주요 동작은 밖에 둔다.",
  ],
  confusables: [
    { slug: "hamburger-menu", diff: "케밥은 한 항목의 더보기 동작, 햄버거(줄 세 개)는 사이트 전체 메뉴를 연다." },
    { slug: "menu-button", diff: "케밥 메뉴는 점 세 개 아이콘 모양의 메뉴 버튼이다. 동작과 키보드 규칙은 메뉴 버튼과 같다." },
    { slug: "meatball-menu", diff: "미트볼(가로 점 세 개 ⋯)은 모양만 다르고 역할은 같다. 보통 가로 공간이 넉넉한 곳에 쓴다." },
    { slug: "swipe-actions", diff: "스와이프 액션은 줄을 밀어야 드러나는 숨은 지름길이다. 케밥 메뉴는 눈에 보이고 키보드로도 되어 그 대안이 된다." },
    { slug: "context-menu", diff: "컨텍스트 메뉴는 오른쪽 클릭·길게 누르기로 여는 숨은 지름길이다. 케밥 메뉴는 점 세 개 버튼이 보여 누구나 찾는다." },
  ],
  prompts: {
    ko: "파일 목록의 각 행 오른쪽 끝에 케밥 메뉴(세로 점 세 개) 버튼을 달아 줘. aria-label=\"더보기\", 누르면 '이름 바꾸기·이동·삭제' 메뉴가 열리게 하고, WAI-ARIA 메뉴 버튼 패턴의 키보드 동작을 따라 줘.",
    en: "Add a kebab menu (vertical three dots) button at the right end of each file row, with aria-label=\"More\". It opens a 'Rename / Move / Delete' menu and follows the WAI-ARIA menu button keyboard behavior.",
    wrong: [
      { text: "줄 세 개 메뉴 넣어 줘", slug: "hamburger-menu", why: "사이트 메뉴를 여는 햄버거가 나온다. 항목별 더보기는 케밥." },
      { text: "점 세 개 버튼", slug: "meatball-menu", why: "가로(미트볼)인지 세로(케밥)인지, 누르면 무엇이 열리는지가 빠졌다." },
    ],
  },
  anatomy: {
    markup: ["<button aria-label=\"더보기\" aria-haspopup=\"menu\" aria-expanded> — 아이콘(⋮)은 aria-hidden.", "열리는 목록은 메뉴 버튼과 같은 role=\"menu\"·\"menuitem\"."],
    aria: ["아이콘뿐이라 이름(aria-label)이 꼭 필요하다. 같은 목록의 여러 케밥은 '회의록 더보기'처럼 대상을 넣으면 구분된다."],
    keyboard: ["메뉴 버튼과 같다: Enter·Space로 열고 ↑/↓로 이동, Esc로 닫으면 버튼으로 초점."],
  },
  sources: [
    { title: "WAI-ARIA APG — Menu Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/" },
    { title: "Nielsen Norman Group — Designing Effective Contextual Menus", url: "https://www.nngroup.com/articles/contextual-menus/" },
    { title: "Material Design 3 — Menus", url: "https://m3.material.io/components/menus/overview" },
  ],
};

export default term;
