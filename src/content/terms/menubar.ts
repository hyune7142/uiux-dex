import type { Term } from "../schema";

const term: Term = {
  slug: "menubar",
  nameKo: "메뉴바",
  nameEn: "Menubar",
  category: "components",
  subcategory: "navigation",
  aliases: ["메뉴 바", "메뉴 막대", "상단 메뉴 막대", "파일 편집 보기 메뉴", "앱 메뉴 줄", "menubar", "menu bar", "application menu bar"],
  tagline: "'파일·편집·보기'처럼 가로로 늘어선 명령 메뉴 줄",
  summary:
    "프로그램 창 위쪽에 '파일·편집·보기·도움말'처럼 메뉴 이름을 가로로 늘어놓고, 하나를 열면 그 아래로 명령 목록이 내려오는 메뉴 줄. 맥의 화면 맨 위 메뉴 막대, 웹 문서·디자인 도구의 상단 메뉴가 이것이다. WAI-ARIA APG의 menubar 패턴은 데스크톱 프로그램처럼 Tab으로는 메뉴바에 한 번만 들어가고 ←/→로 메뉴 이름을, ↓로 열고 ↑/↓로 명령을 고르며 Esc로 닫는다. 웹사이트의 페이지 이동 메뉴는 보통 이런 화살표 조작 없이 링크 목록 + 펼침 버튼으로 만든다.",
  usage: [
    "웹에서 돌아가는 문서 편집기·디자인 도구·관리 프로그램처럼 명령이 많은 앱.",
    "메뉴 이름은 4~8개, 명령은 묶음 구분선과 단축키 표시를 함께.",
    "웹사이트 이동 메뉴에는 쓰지 않는다 — 사용자는 Tab으로 링크를 지나리라 기대한다.",
  ],
  confusables: [
    { slug: "toolbar", diff: "툴바는 아이콘 버튼을 늘어놓아 누르면 바로 실행된다. 메뉴바는 메뉴 이름을 늘어놓고 누르면 명령 목록이 열린다. 둘 다 Tab 한 번 + 화살표 이동이다." },
    { slug: "menu-button", diff: "메뉴 버튼은 버튼 하나가 메뉴 하나를 연다. 메뉴바는 그런 메뉴 여러 개를 한 줄에 이어 붙여 ←/→로 옆 메뉴로 바로 옮겨 간다." },
    { slug: "mega-menu", diff: "메가 메뉴는 웹사이트에서 '어디로 갈지'를 링크 묶음으로 넓게 펼친다(Tab 이동). 메뉴바는 '무엇을 할지' 명령을 세로 목록으로 연다(화살표 이동)." },
  ],
  prompts: {
    ko: "웹 문서 편집기 위쪽에 메뉴바를 만들어 줘. role=\"menubar\" 안에 '파일·편집·보기' menuitem(aria-haspopup, aria-expanded), 각각 role=\"menu\" 하위 목록. APG 메뉴바 키보드: Tab은 한 번만 멈추고 ←/→로 메뉴 이름 이동, ↓·Enter로 열어 첫 명령에 초점, 열린 채 ←/→면 옆 메뉴가 열리고, Esc는 메뉴만 닫고 메뉴 이름으로 초점.",
    en: "Add a menubar to the top of the web document editor: role=\"menubar\" with 'File, Edit, View' menuitems (aria-haspopup, aria-expanded), each with a role=\"menu\" submenu. APG menubar keyboard: one Tab stop, ←/→ between menu names, ↓ or Enter opens and focuses the first command, ←/→ while open switches to the neighbouring menu, Esc closes the menu and returns focus to its name.",
    wrong: [
      { text: "위에 도구 막대 만들어 줘", slug: "toolbar", why: "누르면 바로 실행되는 아이콘 버튼 줄이 나온다. 이름을 누르면 명령 목록이 열리는 줄이면 '메뉴바'." },
      { text: "사이트 상단 메뉴바 만들어 줘", slug: "mega-menu", why: "웹사이트 이동 메뉴라면 화살표 조작의 menubar보다 링크 + 펼침 버튼(메가 메뉴·디스클로저)이 맞다. 앱 명령 메뉴일 때만 menubar." },
    ],
  },
  anatomy: {
    markup: [
      "<ul role=\"menubar\" aria-label> > <li role=\"none\"> > <button role=\"menuitem\" aria-haspopup=\"menu\" aria-expanded>. 그 옆 <ul role=\"menu\">.",
      "명령은 role=\"menuitem\", 켜고 끄는 것은 menuitemcheckbox, 하나만 고르는 것은 menuitemradio.",
    ],
    aria: ["로빙 tabindex: 메뉴바 안에서 tabindex=\"0\"은 하나뿐.", "열린 메뉴 이름에 aria-expanded=\"true\". 단축키는 aria-keyshortcuts로 알린다."],
    keyboard: [
      "Tab: 메뉴바로 들어오고 나간다(한 번만 멈춤). ←/→: 메뉴 이름 이동, 열려 있으면 옆 메뉴를 연다.",
      "↓·Enter·Space: 메뉴 열고 첫 명령. ↑/↓: 명령 이동, Home/End: 처음·끝. Enter: 실행하고 닫기. Esc: 닫고 메뉴 이름으로.",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Menu and Menubar Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menubar/" },
    { title: "WAI-ARIA APG — Editor Menubar Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/menubar/examples/menubar-editor/" },
    { title: "MDN — ARIA: menubar role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/menubar_role" },
    { title: "Apple HIG — The menu bar", url: "https://developer.apple.com/design/human-interface-guidelines/the-menu-bar" },
  ],
};

export default term;
