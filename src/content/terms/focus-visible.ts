import type { Term } from "../schema";

const term: Term = {
  slug: "focus-visible",
  nameKo: "초점 표시",
  nameEn: "Focus visible",
  category: "ux-principles",
  subcategory: "accessibility",
  aliases: ["초점 표시", "focus visible", "focus indicator", "focus ring", ":focus-visible", "focus not obscured", "초점 상태", "focus state", "focused state", ":focus"],
  tagline: "키보드 초점이 어디 있는지 보이게",
  summary:
    "키보드로 다룰 수 있는 UI에는 키보드 초점 표시가 보이는 작동 방식이 있어야 한다 — WCAG 2.2 성공 기준 2.4.7(AA). 어떤 요소에 키보드 초점이 있는지 알게 하려는 것이다(W3C). 2.2에서 새로 생긴 2.4.11 초점 가려지지 않음(최소, AA)은 초점을 받은 구성 요소가 작성자가 만든 콘텐츠(고정 머리·바닥, 쿠키 배너 등)에 완전히 가려지지 않아야 한다고 정한다. CSS의 :focus-visible은 브라우저가 초점을 드러내야 한다고 판단할 때만 맞는 의사 클래스다(MDN).",
  usage: [
    "2.4.7의 '작동 방식'은 브라우저가 키보드를 쓸 때만 초점 표시를 보이는 식으로 최적화하는 것을 허용한다. 초점 표시는 시간이 지나면 사라지면 안 된다(W3C).",
    "초점 표시는 보통 테두리·윤곽 같은 비텍스트라서 1.4.11 비텍스트 대비(3:1)도 받는다(W3C). MDN도 초점 표시가 3:1 이상이어야 한다고 쓰고, 시력이 낮은 사람과 햇빛 아래에서 화면을 보는 사람에게 도움이 된다고 쓴다.",
    ":focus vs :focus-visible(MDN): :focus는 초점이 가면 늘 맞아서 마우스로 버튼을 눌러도 윤곽이 생긴다. 그게 보기 싫어 윤곽을 지우는 일이 많았는데, 초점 스타일을 지우면 눈으로 보는 키보드 사용자는 페이지를 쓸 수 없다. :focus-visible은 브라우저의 판단(예: 마우스로 누른 버튼엔 안 보이고, 글을 칠 칸에는 보임)을 따르면서 모양만 바꾸게 한다.",
    "2.4.11은 일부만 가려지는 것은 허용하지만(AA) 되도록 덜 가리게 설계하라고 한다. 고정 머리·바닥·모달이 아닌 대화 상자가 흔한 원인이고, 쿠키 배너는 모달로 만들거나 스크롤 여백(scroll-padding)으로 겹치지 않게 하면 통과한다(W3C).",
    "초점 상태(머티리얼 3): '사용자가 키보드나 음성 같은 입력 방식으로 요소를 가리켰음을 알린다.' 닐슨 노먼 그룹은 초점을 색 변화만이 아니라 테두리·윤곽으로 보이라고 한다(기본 신호라 사람들이 기대하고, 색 변화만으로는 시력이 약한 사람이 못 알아볼 수 있다). 애플: 글·검색 칸에는 초점 고리, 목록·모음에는 강조(highlight)를 쓴다.",
  ],
  confusables: [
    { slug: "skip-link", diff: "건너뛰기 링크는 키보드 사용자가 반복되는 메뉴를 건너뛰게 하는 링크이고, 보통 초점을 받았을 때만 나타난다. 초점 표시는 지금 초점이 어디 있는지 보이게 하는 기준이라, 건너뛰기 링크도 초점이 왔을 때 보여야 쓸 수 있다 — 이 사전의 설명." },
    { slug: "pour", diff: "POUR는 네 원칙 전체이고, 초점 표시는 그중 조작 가능 원칙 아래 성공 기준(2.4.7·2.4.11)이다." },
    { slug: "interaction-state-color", diff: "상호작용 상태 색은 호버·누름·고름의 색 변화 규칙이고, 초점 표시는 키보드 초점 위치를 보이는 윤곽이다. 플루언트·애틀래시안은 초점을 색이 아니라 테두리로 따로 그리고, 고름과 초점을 구분하라고 한다." },
    { slug: "hover-state", diff: "호버는 마우스 포인터 위치라 키보드로는 생기지 않는다. 초점 표시는 키보드 초점 위치를 보인다." },
    { slug: "selected-state", diff: "선택됨은 고른 결과라 초점이 떠나도 남는다. 초점 표시는 지금 키보드가 있는 곳이고, 둘은 따로 그린다." },
  ],
  prompts: {
    ko: "사이트 전체의 초점 표시를 다시 만들어 줘. outline: none은 모두 지우고, :focus-visible에 강조색 2px 윤곽 + 2px 간격을 줘서 바탕과 3:1 이상 되게 해 줘. 고정 머리 높이만큼 html에 scroll-padding-top을 줘서 Tab으로 간 요소가 머리 아래 숨지 않게 해 줘.",
    en: "Rebuild focus styles site-wide: remove every outline: none, give :focus-visible a 2px accent outline with 2px offset at 3:1 or better against the background, and set scroll-padding-top on html to the sticky header height so tabbed-to elements never hide under it.",
    wrong: [
      { text: "버튼 누를 때 파란 테두리가 보기 싫으니 outline: none 해 줘", why: "MDN은 초점 스타일을 지우면 눈으로 보는 키보드 사용자가 페이지를 쓸 수 없다고 쓴다. 마우스에서만 안 보이게 하려면 :focus-visible을 쓴다." },
      { text: "초점이 가면 1초 동안만 윤곽을 보여 줘", why: "W3C 2.4.7 이해 문서는 초점 표시가 시간 제한으로 사라지면 안 된다고 쓴다." },
    ],
  },
  anatomy: {
    markup: ["초점 스타일은 :focus 대신 :focus-visible에 준다. 고정 머리·바닥이 있으면 scroll-padding으로 초점 요소가 가려지지 않게 한다."],
    aria: ["초점 표시는 눈에 보이는 단서이고 ARIA로 대신할 수 없다. 화면 낭독기는 초점이 간 요소의 이름·역할을 따로 읽는다."],
    keyboard: ["Tab·Shift+Tab으로 옮길 때마다 지금 초점이 어디인지 보여야 한다. 초점을 스크립트로 옮길 때도 표시가 보인다(MDN: 스크립트로 초점을 관리할 때도 초점 스타일이 필요)."],
  },
  sources: [
    { title: "W3C — Understanding SC 2.4.7: Focus Visible", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html" },
    { title: "W3C — Understanding SC 2.4.11: Focus Not Obscured (Minimum)", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html" },
    { title: "W3C — WCAG 2.2 (New Features in WCAG 2.2)", url: "https://www.w3.org/TR/WCAG22/" },
    { title: "MDN — :focus-visible", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible" },
    { title: "Material Design 3 — States: Applying states (Focused)", url: "https://m3.material.io/foundations/interaction/states/applying-states" },
    { title: "Nielsen Norman Group — Button States: Communicate Interaction (Focus)", url: "https://www.nngroup.com/articles/button-states-communicate-interaction/" },
    { title: "Apple HIG — Focus and selection", url: "https://developer.apple.com/design/human-interface-guidelines/focus-and-selection" },
  ],
};

export default term;
