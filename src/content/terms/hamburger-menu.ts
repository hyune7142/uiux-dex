import type { Term } from "../schema";

const term: Term = {
  slug: "hamburger-menu",
  nameKo: "햄버거 메뉴",
  nameEn: "Hamburger menu",
  category: "components",
  subcategory: "navigation",
  aliases: ["햄버거", "햄버거 버튼", "삼선 메뉴", "줄 세 개 메뉴", "hamburger", "hamburger menu", "menu button", "nav toggle"],
  tagline: "줄 세 개 버튼을 눌러 숨긴 메뉴를 펼치는 것",
  summary: "줄 세 개 모양의 버튼으로, 누르면 숨겨 둔 사이트 메뉴가 펼쳐진다. 좁은 화면에서 메뉴 자리를 아끼지만, 메뉴가 숨어 있어 덜 쓰이게 되는 단점이 있다.",
  usage: [
    "휴대폰 폭에서 헤더에 메뉴를 다 펼칠 자리가 없을 때.",
    "넓은 화면에서는 주요 메뉴를 펼쳐 보여 주는 편이 더 많이 쓰인다(숨기면 덜 쓰인다).",
    "아이콘만 두지 말고 '메뉴' 글자를 함께 두면 알아보기 쉽다.",
  ],
  confusables: [
    { slug: "morph", diff: "모핑은 열 때 세 줄 아이콘이 X로 이어져 바뀌는 움직임이다(닐슨 노먼 그룹의 예). 햄버거 메뉴는 그 버튼과 메뉴 부품이다." },
    { slug: "drawer", diff: "햄버거는 줄 세 개 모양의 '버튼'이고, 드로어는 그 버튼을 누르면 옆에서 나오는 '판'이다." },
    { slug: "kebab-menu", diff: "케밥(점 세 개 세로)은 한 항목의 더보기 동작 메뉴, 햄버거는 사이트 전체 메뉴를 연다." },
    { slug: "bottom-tab-bar", diff: "햄버거는 메뉴를 숨겨 두었다가 펼치고, 하단 탭바는 주요 메뉴가 화면 아래에 늘 보인다." },
    { slug: "jakobs-law", diff: "제이콥의 법칙은 사람들이 다른 사이트에서 익힌 관례를 기대한다는 원리이고, 햄버거 메뉴는 줄 세 개 = 메뉴라는 그 관례의 대표 예다. 아이콘만 두기보다 '메뉴' 글자를 함께 달면 더 잘 통한다." },
    { slug: "disclosure", diff: "디스클로저는 버튼 하나로 아무 내용이나 펼치고 접는 일반 부품이다. 햄버거 메뉴는 그 방식으로 사이트 메뉴를 펼칠 수 있다." },
    { slug: "discoverability", diff: "발견 가능성은 숨긴 메뉴를 사용자가 알아채느냐의 문제다. NN/g는 햄버거 메뉴가 모두가 알거나 바로 찾는 것이 아니라고 보고한다." },
  ],
  prompts: {
    ko: "휴대폰 폭에서 헤더 오른쪽에 햄버거 메뉴 버튼(아이콘 + '메뉴' 글자)을 둬. 누르면 헤더 바로 아래로 메뉴 목록이 펼쳐지게(디스클로저), 버튼에 aria-expanded와 aria-controls를 달고, 메뉴는 <nav aria-label=\"주요 메뉴\">로 만들어 줘.",
    en: "On mobile, put a hamburger menu button (icon plus the word 'Menu') on the right of the header. Pressing it expands the menu list right below the header (disclosure pattern); give the button aria-expanded and aria-controls, and make the menu a <nav aria-label=\"Main\">.",
    wrong: [
      { text: "옆에서 나오는 햄버거 만들어 줘", slug: "drawer", why: "버튼과 판이 섞였다. 옆에서 나오는 판까지 원하면 '햄버거 버튼을 누르면 드로어가 열린다'고 말한다." },
      { text: "점 세 개 메뉴 넣어 줘", slug: "kebab-menu", why: "항목별 더보기 메뉴(케밥)가 나온다. 사이트 메뉴면 햄버거." },
    ],
  },
  anatomy: {
    markup: ["진짜 <button>(링크 아님). 아이콘은 aria-hidden, 이름은 보이는 글자나 aria-label('메뉴').", "펼쳐지는 메뉴는 <nav> 안의 링크 목록."],
    aria: ["aria-expanded=\"true|false\"로 펼침 상태, aria-controls로 메뉴를 가리킨다(디스클로저 패턴)."],
    keyboard: ["Enter·Space로 펼치고 접는다. 펼친 뒤 Tab으로 메뉴 링크에 차례로 닿는다.", "드로어로 여는 경우에는 드로어(모달)의 키보드 규칙을 따른다."],
  },
  sources: [
    { title: "WAI-ARIA APG — Disclosure Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/" },
    { title: "WAI-ARIA APG — Disclosure Navigation Menu Example", url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/" },
    { title: "Nielsen Norman Group — Hamburger Menus and Hidden Navigation Hurt UX Metrics", url: "https://www.nngroup.com/articles/find-navigation-mobile-even-hamburger/" },
  ],
};

export default term;
