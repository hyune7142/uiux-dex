import type { Term } from "../schema";

const term: Term = {
  slug: "modal-vs-bottom-sheet",
  nameKo: "모달 vs 바텀시트",
  nameEn: "Modal vs Bottom sheet",
  category: "components",
  subcategory: "overlay",
  aliases: ["모달", "모달 창", "다이얼로그", "대화 상자", "바텀시트", "바텀 시트", "modal", "dialog", "bottom sheet", "action sheet", "아래서 올라오는 창", "아래에서 올라오는 창"],
  summary:
    "모달은 화면 가운데 떠서 뒤 화면을 막는 대화 창이고, 바텀시트는 화면 아래에서 올라오는 판이다. 바텀시트가 뒤 화면을 막으면(모달 바텀시트) 모달의 한 형태다.",
  usage: [
    "모달: 삭제 확인, 짧은 입력처럼 하던 일을 멈추고 먼저 답해야 할 때. 넓은 화면에 어울린다.",
    "바텀시트: 휴대폰에서 공유·더보기 옵션처럼 지금 화면에 이어지는 선택지를 엄지가 닿는 아래쪽에 보여 줄 때.",
    "뒤 화면을 막지 않는 바텀시트(스탠더드 바텀시트)도 있다 — 지도 앱의 장소 정보 판처럼 함께 조작한다.",
  ],
  confusions: [
    { term: "팝업", diff: "'팝업'은 새 브라우저 창부터 작은 겹침 창까지 뭉뚱그린 말이다. 뒤를 막는 창이면 모달이라고 정확히 부른다." },
    { term: "드로어", diff: "드로어는 화면 옆에서 미끄러져 나오는 탐색 메뉴 판, 바텀시트는 아래에서 올라오는 선택·정보 판이다." },
    { term: "팝오버", diff: "팝오버는 누른 요소 옆에 붙어 뜨고 뒤를 막지 않는다. 모달은 화면 가운데서 뒤를 막는다." },
  ],
  prompts: {
    ko: "휴대폰 폭에서는 '공유하기' 옵션을 모달 바텀시트로 띄워 줘. 아래에서 올라오고 뒤 화면은 어둡게 막아 줘. Esc나 바깥 누르기, 닫기 버튼으로 닫히고, 닫히면 원래 '공유' 버튼으로 초점이 돌아오게 해 줘.",
    en: "On mobile widths, show the 'Share' options in a modal bottom sheet. It slides up from the bottom and dims the page behind it. Close it with Esc, a click outside, or a close button, and return focus to the 'Share' button afterwards.",
    wrong: [
      { text: "팝업 띄워 줘", why: "새 창, 가운데 모달, 툴팁 중 무엇이 나올지 모른다. 위치(가운데/아래)와 뒤를 막는지까지 말한다." },
      { text: "아래 창 하나 만들어 줘", why: "화면 아래에 늘 붙어 있는 띠(하단 배너)로 만들어질 수 있다. '아래에서 올라오는 바텀시트'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<dialog> 요소를 showModal()로 연다(또는 role=\"dialog\" aria-modal=\"true\"). 바텀시트도 같은 구조에서 위치와 모양만 다르다.",
      "끌어 내리는 손잡이는 장식일 뿐이다. 키보드·화면 낭독기 사용자를 위해 닫기 버튼을 따로 둔다.",
    ],
    aria: [
      "aria-labelledby로 창의 제목을 이름으로 연결한다.",
      "열려 있는 동안 뒤 화면은 조작·읽기가 막혀야 한다(showModal() 또는 inert).",
    ],
    keyboard: [
      "열리면 창 안의 첫 요소로 초점이 간다. Tab·Shift+Tab은 창 안에서만 돈다.",
      "Esc로 닫고, 닫히면 창을 연 버튼으로 초점이 돌아간다.",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    { title: "Material Design 3 — Bottom sheets", url: "https://m3.material.io/components/bottom-sheets/overview" },
    { title: "Material Design 3 — Dialogs", url: "https://m3.material.io/components/dialogs/overview" },
    { title: "MDN — <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
  ],
};

export default term;
