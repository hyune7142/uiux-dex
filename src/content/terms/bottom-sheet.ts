import type { Term } from "../schema";

const term: Term = {
  slug: "bottom-sheet",
  nameKo: "바텀시트",
  nameEn: "Bottom sheet",
  category: "components",
  subcategory: "overlay",
  aliases: ["바텀 시트", "bottom sheet", "모달 바텀시트", "action sheet", "액션 시트", "하단 시트", "아래서 올라오는 창", "아래에서 올라오는 창", "시트 손잡이", "grabber"],
  tagline: "아래에서 올라오고 끌어내려 닫는 판",
  summary:
    "화면 아래에서 올라오는 판. 공유·더보기처럼 지금 화면에 이어지는 선택지를 엄지가 닿는 곳에 보여 주고, 손잡이를 끌어내려 닫을 수 있다.",
  usage: [
    "휴대폰에서 공유·더보기 같은 선택지 목록을 보여 줄 때.",
    "뒤 화면을 막는 '모달 바텀시트'와, 막지 않고 함께 조작하는 '스탠더드 바텀시트'(지도 앱의 장소 정보 판)가 있다.",
    "넓은 화면에서는 가운데 모달이나 메뉴가 더 자연스러울 수 있다.",
    "크기를 바꿀 수 있는 시트에는 위쪽 손잡이(grabber)를 둔다 — 애플 HIG: 끌어서 크기를 바꿀 수 있다는 걸 보여 주고, 눌러서 멈춤 높이를 차례로 바꾸며, VoiceOver로도 크기를 바꾸게 해 준다. 컴포즈는 DragHandle.",
  ],
  confusables: [
    { slug: "modal", diff: "바텀시트는 아래에서 올라오고 끌어내려 닫는다. 모달은 가운데 뜬다." },
    { slug: "snackbar", diff: "바텀시트는 선택지를 담는 판이고, 스낵바는 흐름을 막지 않는 짧은 알림 띠다." },
    { slug: "drawer", diff: "드로어는 옆에서 미끄러져 나오는 탐색 메뉴 판이다." },
    { slug: "slide-up", diff: "바텀시트는 UI 부품의 이름, 슬라이드 업은 그 부품이 열릴 때 쓰는 움직임의 이름이다." },
    { slug: "dialog", diff: "바텀시트는 아래에서 올라오는 모양의 다이얼로그다. 뒤를 막으면 모달 바텀시트." },
    { slug: "side-sheet", diff: "사이드 시트는 옆에서 나와 넓은 화면에서 본문과 나란히 쓰기 좋다. 바텀시트는 아래에서 올라와 휴대폰에 맞다." },
    { slug: "backdrop", diff: "백드롭은 모달 바텀시트가 열릴 때 그 뒤 나머지 화면을 덮는 막이다. 바텀시트는 그 위에 올라온 판이다." },
  ],
  prompts: {
    ko: "휴대폰 폭에서는 '공유하기' 옵션을 모달 바텀시트로 띄워 줘. 아래에서 올라오고 뒤 화면은 어둡게 막아 줘. 손잡이를 끌어내리면 닫히고, 키보드·화면 낭독기용 닫기 버튼도 따로 둬. Esc로도 닫히고 닫히면 '공유' 버튼으로 초점이 돌아가게.",
    en: "On mobile widths, show the 'Share' options in a modal bottom sheet that slides up and dims the page behind it. Dragging the handle down closes it; also provide a visible close button for keyboard and screen-reader users. Esc closes it and focus returns to the 'Share' button.",
    wrong: [
      { text: "팝업 띄워 줘", slug: "modal", why: "가운데 모달이 나온다. 아래에서 올라오는 판이면 바텀시트라고 말한다." },
      { text: "아래 창 하나 만들어 줘", why: "화면 아래에 늘 붙어 있는 띠(하단 배너)로 만들어질 수 있다." },
    ],
  },
  anatomy: {
    markup: [
      "<dialog>를 showModal()로 열고 위치·모양만 아래로(모달 바텀시트).",
      "끌어내리는 손잡이는 장식일 뿐이다 — 닫기 버튼을 따로 둔다.",
    ],
    aria: [
      "aria-labelledby로 시트 제목을 이름으로 연결한다.",
      "끌기로만 할 수 있는 동작이 없어야 한다(WCAG 2.5.7 끌기 동작).",
    ],
    keyboard: ["열리면 시트 안으로 초점, Tab은 시트 안에서만 돈다.", "Esc로 닫고, 닫히면 연 버튼으로 초점이 돌아간다."],
  },
  sources: [
    { title: "Material Design 3 — Bottom sheets", url: "https://m3.material.io/components/bottom-sheets/guidelines" },
    { title: "Apple HIG — Sheets", url: "https://developer.apple.com/design/human-interface-guidelines/sheets" },
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    { title: "WCAG 2.2 — Understanding 2.5.7 Dragging Movements", url: "https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html" },
  ],
};

export default term;
