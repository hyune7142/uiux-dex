import type { Term } from "../schema";

const term: Term = {
  slug: "popover",
  nameKo: "팝오버",
  nameEn: "Popover",
  category: "components",
  subcategory: "overlay",
  aliases: ["팝 오버", "popover", "pop over", "말풍선 창", "작은 겹침 창", "옆에 뜨는 창"],
  tagline: "누른 요소 옆에 붙어 뜨고 바깥을 누르면 닫히는 작은 창",
  summary: "버튼을 누르면 그 버튼 옆에 붙어 뜨는 작은 창. 짧은 설명이나 몇 가지 선택지를 담고, 바깥을 누르거나 Esc를 누르면 닫히며 뒤 화면을 막지 않는다.",
  usage: [
    "필터·보기 설정처럼 몇 가지 선택지를 버튼 가까이에 펼칠 때.",
    "'?' 버튼을 눌러 보는 조금 긴 도움말 — 링크나 버튼이 들어가도 된다.",
    "내용이 길거나 답을 받아야 하면 모달이 맞다.",
  ],
  confusables: [
    { slug: "scale-in", diff: "스케일 인은 작은 크기에서 커지며 나타나는 움직임이다. 팝오버에 쓸 때는 누른 요소 쪽에서 커지게 한다(이 사전의 설명)." },
    { slug: "modal", diff: "팝오버는 누른 곳 옆에 붙고 뒤를 막지 않는다. 모달은 가운데서 뒤를 막는다." },
    { slug: "popup", diff: "팝오버는 내가 누를 때만 그 옆에 뜬다. 레이어 팝업은 페이지에 들어오면 알아서 뜬다." },
    { slug: "tooltip", diff: "툴팁은 마우스를 올리거나 초점이 가면 뜨는 글 한 줄이고 누를 것이 없다. 팝오버는 눌러서 열고 안에 버튼이 있을 수 있다." },
    { slug: "dialog", diff: "팝오버는 누른 곳 옆에 붙는 가벼운 겹침이고 바깥을 누르면 스스로 닫힌다. 다이얼로그는 따로 떠서 대화하는 창이다." },
    { slug: "menu-button", diff: "팝오버는 아무 내용이나 담는 작은 창이고, 메뉴 버튼의 메뉴는 동작 항목만 담고 화살표 키로 고른다." },
    { slug: "coachmark", diff: "코치마크는 앱이 먼저 띄우고 나머지 화면을 어둡게 해 한 곳을 짚는다. 팝오버는 사용자가 눌러서 연다." },
    { slug: "context-menu", diff: "컨텍스트 메뉴는 오른쪽 클릭으로 그 자리에 뜨는 동작 목록이고 화살표 키로 고른다. 팝오버는 버튼을 눌러 아무 내용이나 담는다." },
    { slug: "hover-card", diff: "호버 카드는 누르지 않고 마우스를 올리거나 초점만 가도 뜨는 미리보기다. 팝오버는 눌러서 열고 바깥을 누르면 닫는다." },
    { slug: "notification-center", diff: "알림 센터는 흔히 팝오버(또는 사이드 시트)에 담기는 알림 목록 '내용'이다. 팝오버는 그 그릇이다." },
    { slug: "toggletip", diff: "토글팁은 팝오버 부품 위에 만든 툴팁 모양의 짧은 설명이다(카본·차크라). 팝오버는 설정·폼 같은 아무 내용이나 담는다." },
    { slug: "disclosure", diff: "디스클로저는 그 자리 아래로 내용을 펼쳐 뒤 내용을 아래로 민다. 팝오버는 버튼 옆에 떠서 다른 내용 위에 겹친다." },
  ],
  prompts: {
    ko: "목록 위 '보기 설정' 버튼을 누르면 버튼 바로 아래에 팝오버를 띄워 줘. 안에는 '사진 보기' 체크박스 두 개. HTML popover 속성과 popovertarget으로 만들어 바깥을 누르거나 Esc를 누르면 닫히게 하고, 뒤 화면은 막지 마.",
    en: "When the 'View options' button above the list is pressed, open a popover right below it containing two checkboxes. Build it with the HTML popover attribute and popovertarget so it light-dismisses on outside click or Esc, without blocking the page.",
    wrong: [
      { text: "보기 설정 팝업 띄워 줘", slug: "popup", why: "화면 가운데·구석의 팝업이나 모달이 나온다. 버튼 옆에 붙는 작은 창이면 팝오버." },
      { text: "보기 설정 툴팁", slug: "tooltip", why: "마우스를 올릴 때만 뜨는 글 상자가 나와 안의 체크박스를 누를 수 없다." },
    ],
  },
  anatomy: {
    markup: [
      "<button popovertarget=\"id\"> + <div popover id=\"id\"> — 바깥 누르기·Esc 닫기를 브라우저가 해 준다.",
      "팝오버는 맨 위 층(top layer)에 그려진다. 버튼 옆 위치는 CSS 앵커 위치 지정이나 스크립트로 맞춘다.",
    ],
    aria: ["popovertarget을 쓰면 버튼에 펼침 상태(aria-expanded)가 자동으로 알려진다.", "안에 대화가 있으면 role=\"dialog\" + 이름을 준다."],
    keyboard: ["Enter·Space로 열고, Tab을 누르면 팝오버 안으로 들어간다.", "Esc로 닫고 초점은 버튼으로 돌아간다."],
  },
  sources: [
    { title: "MDN — Popover API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Popover_API" },
    { title: "Apple HIG — Popovers", url: "https://developer.apple.com/design/human-interface-guidelines/popovers" },
  ],
};

export default term;
