import type { Term } from "../schema";

const term: Term = {
  slug: "swipe-actions",
  nameKo: "스와이프 액션",
  nameEn: "Swipe actions",
  category: "components",
  subcategory: "action",
  aliases: ["밀어서 삭제", "옆으로 밀기", "스와이프 삭제", "밀어서 보관", "swipe actions", "swipe to delete", "swipe to dismiss", "swipe gesture"],
  tagline: "목록 줄을 옆으로 밀면 숨은 동작 버튼이 나옴",
  summary:
    "목록의 한 줄을 손가락으로 옆으로 밀면 그 밑에 숨어 있던 '삭제·보관·읽음' 버튼이 드러나는 것. 끝까지 밀면 바로 실행되기도 한다. 메일·메시지 앱처럼 같은 동작을 여러 줄에 반복할 때 빠르다. 다만 밀기는 눈에 보이지 않는 동작이라 처음 쓰는 사람은 모르고, 마우스·키보드·화면 낭독기로는 밀 수 없다 — 그래서 같은 동작을 버튼이나 메뉴로도 꼭 함께 둔다(WCAG 2.5.1·2.5.7).",
  usage: [
    "메일함·알림·할 일 목록처럼 줄마다 같은 한두 동작(삭제·보관)을 빠르게 반복할 때.",
    "밀기는 지름길일 뿐이다. 같은 동작을 줄의 더보기 메뉴나 선택 모드에도 둔다.",
    "삭제처럼 되돌리기 어려운 동작은 실행 뒤 '실행 취소' 스낵바를 띄운다.",
    "왼쪽·오른쪽 밀기의 뜻은 앱 안에서 늘 같게. 색(빨강 = 삭제)과 아이콘도 함께 보여 준다.",
  ],
  confusables: [
    { slug: "kebab-menu", diff: "케밥 메뉴는 점 세 개를 눌러 동작 목록을 연다 — 눈에 보이고 키보드로도 된다. 스와이프 액션은 줄을 밀어야 드러나는 숨은 지름길이라 케밥 메뉴 같은 대안이 함께 필요하다." },
    { slug: "context-menu", diff: "컨텍스트 메뉴는 오른쪽 클릭·길게 누르기로 그 자리에 동작 목록을 띄운다. 스와이프 액션은 줄을 옆으로 밀어 그 밑에 숨은 버튼 한두 개를 드러낸다." },
    { slug: "snackbar", diff: "스낵바는 밀어서 지운 뒤 '실행 취소'를 주는 짧은 알림이다. 스와이프 액션은 지우는 동작 자체다." },
  ],
  prompts: {
    ko: "메일 목록의 각 줄을 왼쪽으로 밀면 빨간 '삭제' 버튼이 드러나게 해 줘(pointer 이벤트로 손가락을 따라 움직이고, 반쯤 넘기면 열린 채 멈춤). 밀 수 없는 사용자를 위해 같은 줄에 '더보기' 메뉴 버튼으로도 삭제를 두고, 지운 뒤에는 '실행 취소' 스낵바를 띄워.",
    en: "Let each mail row slide left to reveal a red 'Delete' button (follow the finger with pointer events; past halfway it stays open). For users who can't swipe, also offer Delete in a 'More' menu button on the same row, and show an 'Undo' snackbar after deleting.",
    wrong: [
      { text: "밀어서 넘기게 해 줘", slug: "carousel", why: "줄이 아니라 내용 전체가 옆으로 넘어가는 캐러셀이 나올 수 있다. 목록 줄 밑의 숨은 버튼이면 '스와이프 액션'." },
      { text: "삭제 메뉴 달아 줘", slug: "kebab-menu", why: "점 세 개 메뉴만 생기고 밀기 지름길은 빠진다. 둘 다 원하면 '스와이프 액션 + 더보기 메뉴'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["줄(<li>) 안에 뒤쪽 동작 버튼 층 + 그 위를 덮는 내용 층. 밀면 내용 층만 translate로 옆으로 간다.", "동작 버튼은 진짜 <button>으로 둔다(드러났을 때 누를 수 있게)."],
    aria: ["밀기에 기대지 않는 대안(메뉴 버튼·선택 모드)을 같은 줄에 둔다(WCAG 2.5.1 포인터 제스처, 2.5.7 끌기 동작).", "숨은 버튼은 드러나기 전엔 초점이 가지 않게(inert·hidden)."],
    keyboard: ["키보드에는 밀기가 없다: 줄의 더보기 버튼 → 메뉴에서 같은 동작.", "삭제 뒤 초점은 다음 줄로 옮긴다."],
  },
  sources: [
    { title: "NN/g — Using Swipe to Trigger Contextual Actions", url: "https://www.nngroup.com/articles/contextual-swipe/" },
    { title: "Apple — SwiftUI swipeActions", url: "https://developer.apple.com/documentation/swiftui/view/swipeactions(edge:allowsfullswipe:content:)" },
    { title: "WCAG 2.2 — Understanding 2.5.1 Pointer Gestures", url: "https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html" },
    { title: "WCAG 2.2 — Understanding 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" },
  ],
};

export default term;
