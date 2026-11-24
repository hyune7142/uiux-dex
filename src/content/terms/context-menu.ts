import type { Term } from "../schema";

const term: Term = {
  slug: "context-menu",
  nameKo: "컨텍스트 메뉴",
  nameEn: "Context menu",
  category: "components",
  subcategory: "action",
  aliases: ["오른쪽 클릭 메뉴", "우클릭 메뉴", "길게 누르기 메뉴", "단축 메뉴", "바로 가기 메뉴", "context menu", "right-click menu", "long-press menu", "shortcut menu"],
  tagline: "오른쪽 클릭·길게 누르면 그 자리에 뜨는 동작 목록",
  summary:
    "눈에 보이는 버튼 없이, 대상 위에서 오른쪽 클릭(휴대폰은 길게 누르기)하면 바로 그 자리에 뜨는 동작 목록. 파일 위에서는 '이름 바꾸기·복사·삭제', 사진 위에서는 '저장·공유'처럼 누른 대상에 맞는 동작이 나온다. 숨은 지름길이라 같은 동작을 눈에 보이는 버튼·메뉴로도 둔다. 키보드로는 Shift+F10이나 메뉴 키로 연다.",
  usage: [
    "파일·사진·표의 칸처럼 대상 하나하나에 쓸 동작이 여럿인 데스크톱형 화면에서.",
    "자주 쓰는 동작의 '지름길'로만. 컨텍스트 메뉴에만 있는 기능은 아무도 못 찾는다.",
    "브라우저 기본 오른쪽 클릭 메뉴(복사·새 탭 열기)를 막는 일은 꼭 필요한 곳에서만.",
  ],
  confusables: [
    { slug: "menu-button", diff: "메뉴 버튼은 눈에 보이는 버튼을 눌러 연다. 컨텍스트 메뉴는 버튼 없이 대상 위에서 오른쪽 클릭·길게 눌러 그 자리(마우스 위치)에 연다." },
    { slug: "kebab-menu", diff: "케밥 메뉴는 점 세 개 버튼이 보여서 처음 쓰는 사람도 찾는다. 컨텍스트 메뉴는 숨은 지름길이라 케밥 메뉴 같은 보이는 길과 함께 둔다." },
    { slug: "swipe-actions", diff: "스와이프 액션은 줄을 옆으로 밀어 숨은 버튼 한두 개를 드러낸다. 컨텍스트 메뉴는 길게 누르거나 오른쪽 클릭해 동작 목록 전체를 띄운다." },
    { slug: "popover", diff: "팝오버는 버튼을 눌러 그 옆에 아무 내용이나 담는 작은 창이다. 컨텍스트 메뉴는 동작 항목만 담고 화살표 키로 고른다." },
  ],
  prompts: {
    ko: "파일 목록에서 줄을 오른쪽 클릭하면 마우스 위치에 컨텍스트 메뉴를 띄워 줘(contextmenu 이벤트에서 preventDefault). 항목은 '이름 바꾸기·복사·삭제'로 role=\"menu\"/\"menuitem\", 열리면 첫 항목에 초점, ↑/↓·Enter·Esc. 키보드는 줄에 초점이 있을 때 Shift+F10으로 열고, 같은 동작을 줄 끝 '더보기' 버튼에도 둬.",
    en: "In the file list, right-clicking a row opens a context menu at the pointer (preventDefault on the contextmenu event). Items 'Rename / Copy / Delete' use role=\"menu\"/\"menuitem\"; focus the first on open, ↑/↓, Enter, Esc. From the keyboard, Shift+F10 on a focused row opens it, and the same actions are also in a 'More' button at the row's end.",
    wrong: [
      { text: "파일에 메뉴 버튼 달아 줘", slug: "menu-button", why: "줄마다 보이는 버튼이 생기고 오른쪽 클릭은 그대로 브라우저 메뉴가 뜬다. 오른쪽 클릭으로 뜨는 거면 '컨텍스트 메뉴'." },
      { text: "오른쪽 클릭하면 팝오버", slug: "popover", why: "아무 내용 창이 떠서 화살표 키 이동이 빠질 수 있다. 동작 목록이면 '컨텍스트 메뉴'." },
    ],
  },
  anatomy: {
    markup: ["대상에 contextmenu 이벤트 → preventDefault 후 마우스 좌표에 role=\"menu\" 목록을 띄운다.", "화면 끝에 닿으면 안쪽으로 뒤집어 다 보이게 놓는다."],
    aria: ["메뉴는 role=\"menu\" + aria-label, 항목은 role=\"menuitem\".", "숨은 기능이므로 같은 동작을 보이는 버튼으로도 제공한다."],
    keyboard: ["Shift+F10 또는 메뉴(≣) 키로 초점 있는 대상의 메뉴를 연다.", "↑/↓·Home/End 이동, Enter 실행, Esc 닫고 대상으로 초점 복귀."],
  },
  sources: [
    { title: "MDN — Element: contextmenu event", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/contextmenu_event" },
    { title: "Apple HIG — Context menus", url: "https://developer.apple.com/design/human-interface-guidelines/context-menus" },
    { title: "Radix Primitives — Context Menu", url: "https://www.radix-ui.com/primitives/docs/components/context-menu" },
  ],
};

export default term;
