import type { Term } from "../schema";

const term: Term = {
  slug: "menu-button",
  nameKo: "메뉴 버튼",
  nameEn: "Menu button",
  category: "components",
  subcategory: "action",
  aliases: ["드롭다운 메뉴", "액션 메뉴", "더보기 메뉴", "menu button", "dropdown menu", "action menu", "펼치는 메뉴"],
  tagline: "눌러서 펼친 목록에서 '할 일'을 고르는 버튼",
  summary: "누르면 동작 목록(메뉴)이 펼쳐지고, 하나를 고르면 그 일이 바로 실행되는 버튼. 값을 입력하는 드롭다운과 달리 '무엇을 할지'를 고른다.",
  usage: [
    "편집·복제·삭제처럼 한 대상에 쓸 동작이 여럿인데 버튼을 다 늘어놓을 자리가 없을 때.",
    "자주 쓰는 한두 개는 버튼으로 밖에 두고, 나머지만 메뉴에 넣는다.",
    "점 세 개 아이콘으로 만든 메뉴 버튼을 흔히 케밥 메뉴라고 부른다.",
  ],
  confusables: [
    { slug: "dropdown", diff: "메뉴 버튼은 '할 일'을 고르면 바로 실행되고, 드롭다운은 '값'을 골라 두었다가 저장·제출한다." },
    { slug: "kebab-menu", diff: "케밥 메뉴는 점 세 개 아이콘으로 만든 메뉴 버튼의 한 모양이다." },
    { slug: "popover", diff: "메뉴는 동작 항목만 담고 화살표 키로 고른다. 팝오버는 체크박스·글 등 아무 내용이나 담는 작은 창이다." },
    { slug: "meatball-menu", diff: "미트볼 메뉴는 가로 점 세 개 아이콘 모양의 메뉴 버튼이다." },
    { slug: "floating-action-button", diff: "플로팅 버튼은 화면 구석에 떠서 대표 동작 하나를 바로 하고, 메뉴 버튼은 여러 동작 중 하나를 고르게 펼친다." },
    { slug: "split-button", diff: "분할 버튼은 왼쪽을 누르면 기본 동작이 바로 실행되고 오른쪽 ▾만 메뉴를 연다. 메뉴 버튼은 누르면 메뉴만 펼친다." },
    { slug: "speed-dial", diff: "스피드 다이얼은 떠 있는 둥근 버튼 위로 작은 동작 버튼들이 솟아오른다. 메뉴 버튼은 제자리 아래로 글 목록을 펼친다." },
    { slug: "context-menu", diff: "컨텍스트 메뉴는 보이는 버튼 없이 대상 위에서 오른쪽 클릭·길게 눌러 그 자리에 뜬다. 메뉴 버튼은 보이는 버튼을 눌러 연다." },
    { slug: "mega-menu", diff: "메가 메뉴는 웹사이트에서 '어디로 갈지'를 여러 묶음 링크로 넓게 펼친다. 메뉴 버튼은 '할 일'을 세로 한 줄로 고른다." },
    { slug: "menubar", diff: "메뉴바는 메뉴 버튼 여러 개를 한 줄에 이어 붙인 것처럼 ←/→로 옆 메뉴로 옮겨 간다. 메뉴 버튼은 버튼 하나에 메뉴 하나다." },
  ],
  prompts: {
    ko: "카드 오른쪽 위에 '더보기' 메뉴 버튼을 만들어 줘. 누르면 '이름 바꾸기·복제·삭제' 메뉴가 펼쳐지고, WAI-ARIA 메뉴 버튼 패턴으로 버튼에 aria-haspopup=\"menu\"와 aria-expanded, 목록은 role=\"menu\"·\"menuitem\". 열리면 첫 항목에 초점, ↑/↓로 옮기고 Enter로 실행, Esc로 닫으면 버튼으로 초점이 돌아가게.",
    en: "Add a 'More' menu button at the card's top-right. It opens a 'Rename / Duplicate / Delete' menu using the WAI-ARIA menu button pattern: aria-haspopup=\"menu\" and aria-expanded on the button, role=\"menu\" and \"menuitem\" in the list. Focus the first item on open, move with ↑/↓, run with Enter, and close with Esc returning focus to the button.",
    wrong: [
      { text: "편집·삭제 드롭다운 넣어 줘", slug: "dropdown", why: "값을 고르는 <select>가 나와 고른 뒤 '적용'을 눌러야 하는 어색한 화면이 된다." },
      { text: "점 세 개 눌러서 나오는 창", slug: "popover", why: "아무 내용이나 담는 팝오버로 만들어져 화살표 키 이동이 빠질 수 있다. 동작 목록이면 '메뉴 버튼'." },
    ],
  },
  anatomy: {
    markup: ["<button aria-haspopup=\"menu\" aria-expanded aria-controls> + role=\"menu\" 목록 안의 role=\"menuitem\".", "메뉴 항목은 페이지 이동이 아니라 동작이다. 이동 링크 모음이면 내비게이션(디스클로저)으로 만든다."],
    aria: ["열림 상태는 버튼의 aria-expanded로 알린다.", "메뉴 항목 안의 초점은 한 번에 하나(로빙 tabindex 또는 aria-activedescendant)."],
    keyboard: ["Enter·Space·↓: 열고 첫 항목에 초점. ↑/↓: 항목 이동, Home/End: 처음·끝.", "Enter: 실행 후 닫기. Esc: 닫고 버튼으로 초점. Tab: 메뉴를 닫고 다음 요소로."],
  },
  sources: [
    { title: "WAI-ARIA APG — Menu Button Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/" },
    { title: "WAI-ARIA APG — Actions Menu Button Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/examples/menu-button-actions/" },
    { title: "Material Design 3 — Menus", url: "https://m3.material.io/components/menus/overview" },
  ],
};

export default term;
