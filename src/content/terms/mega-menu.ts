import type { Term } from "../schema";

const term: Term = {
  slug: "mega-menu",
  nameKo: "메가 메뉴",
  nameEn: "Mega menu",
  category: "components",
  subcategory: "navigation",
  aliases: ["메가메뉴", "대형 메뉴", "전체 메뉴 펼침", "큰 드롭다운 메뉴", "카테고리 전체 보기", "mega menu", "megamenu", "mega dropdown", "flyout navigation", "내비게이션 메뉴", "navigation menu"],
  tagline: "주 메뉴에서 펼치면 여러 묶음이 한 판에 보이는 큰 메뉴",
  summary:
    "사이트 헤더의 주 메뉴 하나를 펼치면 넓은 판이 열려 하위 메뉴를 여러 묶음(제목 + 링크 목록)으로 한꺼번에 보여 주는 탐색 메뉴. 쇼핑몰 '카테고리'처럼 하위 항목이 많을 때 스크롤 없이 한눈에 보이게 한다. 닐슨 노먼 그룹은 묶음을 카드 소팅 등으로 정하고 묶음 제목을 짧고 서로 다르게 하라고 하며, 마우스를 올려 열 때는 0.5초쯤 멈춘 뒤 열고 벗어나도 0.5초 기다렸다 닫으라고 한다(지나가다 잘못 열리는 것 방지). 키보드·터치에서도 열리게 '누르면 펼치는 버튼'으로 만든다.",
  usage: [
    "하위 분류가 많은 쇼핑몰·포털·기관 사이트의 주 메뉴.",
    "묶음은 일의 순서나 중요도 순으로, 가장 중요한 묶음을 왼쪽 위에. 같은 링크를 두 묶음에 넣지 않는다.",
    "검색창·복잡한 입력은 메가 메뉴 안에 숨기지 않는다. 링크와 묶음 제목만으로 단순하게.",
  ],
  confusables: [
    { slug: "menu-button", diff: "메뉴 버튼은 '이 대상에 할 일'(편집·삭제)을 세로 한 줄로 고르는 메뉴다. 메가 메뉴는 '어디로 갈지'를 여러 묶음 링크로 넓게 펼친다." },
    { slug: "header", diff: "헤더는 맨 위 로고·주 메뉴 띠 전체다. 메가 메뉴는 그 주 메뉴 하나를 눌렀을 때 아래로 펼쳐지는 큰 판이다." },
    { slug: "menubar", diff: "메뉴바는 '파일·편집·보기'처럼 프로그램 명령을 고르는 메뉴 줄(화살표로 이동)이다. 메가 메뉴는 웹사이트의 링크 묶음이라 Tab으로 링크를 지난다." },
    { slug: "category-page", diff: "카테고리 화면은 하위 분류를 사진 타일로 담은 화면 한 장이다. 메가 메뉴는 머리줄에서 펼쳐 하위 분류를 한꺼번에 보이는 메뉴다." },
  ],
  prompts: {
    ko: "쇼핑몰 헤더의 '카테고리' 메뉴를 메가 메뉴로 만들어 줘. <button aria-expanded aria-controls>로 열고 닫는 펼침 버튼, 열리면 헤더 아래 전체 폭 판에 '가전'·'가구'·'생활' 3묶음(묶음 제목 + 링크 4개씩). 마우스로 열 때는 0.5초 머물면 열고, Esc는 판을 닫고 버튼으로 초점을 돌려줘.",
    en: "Turn the 'Categories' item in the store header into a mega menu: a disclosure <button aria-expanded aria-controls> that opens a full-width panel under the header with three groups (Electronics, Furniture, Living — heading + 4 links each). On hover, open after the pointer rests 0.5s; Esc closes the panel and returns focus to the button.",
    wrong: [
      { text: "카테고리 드롭다운 메뉴 만들어 줘", slug: "menu-button", why: "세로 한 줄 메뉴가 나와 하위 분류 수십 개가 길게 스크롤된다. 묶음별로 넓게 펼치면 '메가 메뉴'." },
      { text: "상단에 메뉴바 만들어 줘", slug: "menubar", why: "role=\"menubar\"가 붙은 프로그램식 메뉴가 나와 링크를 화살표로만 오가게 된다. 웹사이트 이동 메뉴면 '펼침 버튼 + 링크 묶음'." },
    ],
  },
  anatomy: {
    markup: [
      "<nav aria-label=\"주 메뉴\"> > <ul> > <li> 안에 펼침 <button>과 판(<div id>). 판 안은 묶음마다 제목 + <ul> 링크.",
      "판은 헤더 아래 전체 폭으로 겹쳐 띄운다(페이지 내용을 밀어내지 않음).",
    ],
    aria: [
      "펼침 버튼에 aria-expanded·aria-controls. menu/menuitem 역할은 쓰지 않는다(링크 목록이라 APG 디스클로저 내비게이션 방식).",
      "지금 보고 있는 페이지의 링크에 aria-current=\"page\".",
    ],
    keyboard: [
      "Tab으로 버튼에 닿고 Enter·Space로 연다. 열린 판의 링크는 Tab으로 차례로 지난다.",
      "Esc는 판을 닫고 펼침 버튼으로 초점을 돌린다. 판 밖으로 Tab이 나가면 닫는다.",
    ],
  },
  sources: [
    { title: "Nielsen Norman Group — Mega Menus Work Well for Site Navigation", url: "https://www.nngroup.com/articles/mega-menus-work-well/" },
    { title: "WAI-ARIA APG — Disclosure Navigation Menu Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/" },
    { title: "W3C WAI Tutorials — Fly-out Menus", url: "https://www.w3.org/WAI/tutorials/menus/flyout/" },
    { title: "Radix Primitives — Navigation Menu", url: "https://www.radix-ui.com/primitives/docs/components/navigation-menu" },
  ],
};

export default term;
