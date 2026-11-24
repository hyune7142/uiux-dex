import type { Term } from "../schema";

const term: Term = {
  slug: "command-palette",
  nameKo: "커맨드 팔레트",
  nameEn: "Command palette",
  category: "components",
  subcategory: "overlay",
  aliases: ["명령 팔레트", "명령 검색", "빠른 실행 창", "⌘K 메뉴", "Ctrl+K", "command palette", "command menu", "cmd+k", "quick open"],
  tagline: "단축키로 띄워 글자로 찾아 바로 실행하는 창",
  summary:
    "⌘K·Ctrl+K 같은 단축키를 누르면 화면 가운데 위에 뜨는 검색 창. 몇 글자만 치면 앱의 명령·페이지·설정이 걸러져 나오고, 화살표와 Enter로 바로 실행한다. 메뉴를 하나하나 열지 않고 키보드만으로 무엇이든 한다는 점에서 숙련자용 지름길이다. VS Code·깃허브·슬랙 등이 쓰고, 구조는 '모달 창 안의 콤보박스'다.",
  usage: [
    "기능·페이지가 많은 도구형 앱(편집기·관리 화면)에서 키보드로 빨리 움직이고 싶은 사람에게.",
    "단축키를 모르는 사람도 찾게 헤더에 '⌘K 검색' 버튼을 같이 둔다.",
    "결과에는 명령 이름과 단축키를 함께 보여 줘 다음엔 단축키로 바로 쓰게 한다.",
    "글 내용을 찾는 검색과는 다르다. 실행할 '명령'이 주인공이다.",
  ],
  confusables: [
    { slug: "search-field", diff: "검색창은 콘텐츠를 찾아 결과 목록 페이지를 보여 준다. 커맨드 팔레트는 단축키로 띄운 창에서 '명령'을 골라 바로 실행한다." },
    { slug: "combobox", diff: "콤보박스는 글자로 걸러 '값'을 고르는 입력칸이다. 커맨드 팔레트는 그 콤보박스를 모달 창에 담아 고르면 바로 실행되는 명령 실행기다." },
    { slug: "modal", diff: "모달은 뒤를 막고 띄우는 창 전반이다. 커맨드 팔레트는 그중 검색칸 하나와 명령 목록만 있고 Esc로 금세 닫는 가벼운 실행 창이다." },
  ],
  prompts: {
    ko: "관리 화면에 커맨드 팔레트를 만들어 줘. ⌘K/Ctrl+K로 <dialog> showModal을 열고 안에 role=\"combobox\" 입력칸(aria-controls로 role=\"listbox\" 결과, aria-activedescendant로 지금 항목). 글자를 치면 명령이 걸러지고 ↑/↓로 옮겨 Enter로 실행, Esc로 닫으면 열기 전 초점으로 돌아가게. 결과에 단축키도 보여 줘.",
    en: "Add a command palette to the admin app: ⌘K/Ctrl+K opens a <dialog> via showModal containing a role=\"combobox\" input (aria-controls pointing to a role=\"listbox\" of results, aria-activedescendant for the active item). Typing filters commands, ↑/↓ moves, Enter runs, Esc closes and restores the previous focus. Show each command's shortcut.",
    wrong: [
      { text: "⌘K 검색창 만들어 줘", slug: "search-field", why: "검색어를 내면 결과 페이지로 가는 검색창이 나온다. 명령을 바로 실행하면 '커맨드 팔레트'." },
      { text: "명령 고르는 콤보박스", slug: "combobox", why: "폼 안의 입력칸이 나와 단축키로 뜨는 창·바로 실행이 빠진다." },
    ],
  },
  anatomy: {
    markup: ["<dialog>(showModal) 안에 <input role=\"combobox\"> + <ul role=\"listbox\"> 결과.", "결과는 묶음 제목(페이지·명령·설정)으로 나누고 단축키를 오른쪽에."],
    aria: ["입력칸: aria-expanded, aria-controls, aria-activedescendant(지금 항목 id), aria-autocomplete=\"list\".", "결과 수 변화는 role=\"status\"로 알린다('명령 3개')."],
    keyboard: ["⌘K / Ctrl+K: 열기(입력칸에 초점). ↑/↓: 항목 이동. Enter: 실행.", "Esc: 닫고 열기 전 초점으로 복귀."],
  },
  sources: [
    { title: "WAI-ARIA APG — Combobox Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" },
    { title: "GitHub Docs — GitHub Command Palette", url: "https://docs.github.com/en/get-started/accessibility/github-command-palette" },
    { title: "VS Code — User Interface (Command Palette)", url: "https://code.visualstudio.com/docs/getstarted/userinterface" },
  ],
};

export default term;
