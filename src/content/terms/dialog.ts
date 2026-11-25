import type { Term } from "../schema";

const term: Term = {
  slug: "dialog",
  nameKo: "다이얼로그",
  nameEn: "Dialog",
  category: "components",
  subcategory: "overlay",
  aliases: ["대화 상자", "대화창", "다이어로그", "dialog", "dialog box", "모달리스", "비모달", "modeless", "non-modal", "modeless dialog"],
  tagline: "본 화면 위에 따로 떠서 묻거나 알리는 창(상위 개념)",
  summary:
    "본 화면 위에 따로 떠서 사용자에게 묻거나 알리는 창 전체를 부르는 이름. 뒤 화면을 막으면 '모달 다이얼로그', 막지 않고 뒤 화면을 계속 쓸 수 있으면 '모달리스(비모달) 다이얼로그'다. 모달은 다이얼로그의 종류가 아니라 성질이다.",
  kinds: {
    parent: "다이얼로그 — 본 화면 위에 따로 뜨는 창",
    children: [
      { name: "모달 다이얼로그", note: "뒤 화면을 막는다. 창을 처리하기 전엔 다른 걸 못 한다." },
      { name: "모달리스(비모달) 다이얼로그", note: "뒤 화면을 그대로 쓸 수 있다. 창과 본 화면을 오간다." },
    ],
  },
  table: {
    head: ["구분", "모달 다이얼로그", "모달리스 다이얼로그"],
    rows: [
      ["뒤 화면", "막힘 (보통 어둡게 가림)", "그대로 쓸 수 있음"],
      ["예", "삭제 확인, 로그인 창", "찾기·바꾸기 창, 채팅 상담 창"],
      ["HTML", "<dialog> + showModal()", "<dialog> + show()"],
      ["접근성", "role=\"dialog\" + aria-modal=\"true\"", "role=\"dialog\""],
      ["초점", "창 안에 가둠, Esc로 닫힘", "창 밖으로 Tab 이동 가능, Esc는 직접 처리"],
    ],
  },
  usage: [
    "사용자에게 무언가 묻거나(확인·입력) 알릴 때 쓰는 창은 모두 다이얼로그다.",
    "먼저 답해야만 다음으로 갈 수 있으면 모달, 본 화면을 보면서 함께 쓰는 창이면 모달리스로 정한다.",
    "국내 현업에서는 '모달 = 화면 가운데 뜨는 창'으로 굳어 다이얼로그와 같은 말처럼 쓰지만, 모달리스 다이얼로그도 있다 — AI에게는 성질까지 말한다.",
  ],
  confusables: [
    { slug: "modal", diff: "다이얼로그는 창 전체를 부르는 이름이고, 모달은 그중 뒤 화면을 막는 성질을 가진 것(모달 다이얼로그)이다." },
    { slug: "alert", diff: "알럿은 경고·확인에 쓰는 모달 다이얼로그의 한 종류다(role=\"alertdialog\")." },
    { slug: "bottom-sheet", diff: "바텀시트는 아래에서 올라오는 모양의 다이얼로그다. 뒤를 막으면 모달, 막지 않으면 모달리스." },
    { slug: "popover", diff: "팝오버는 누른 요소 옆에 붙는 가벼운 겹침으로, 바깥을 누르면 스스로 닫힌다. 다이얼로그는 따로 떠서 대화를 나누는 창이다." },
    { slug: "popup", diff: "팝업은 뭉뚱그린 말이다. 정확히는 다이얼로그(모달·모달리스)나 새 브라우저 창 중 무엇인지 말한다." },
    { slug: "confirm", diff: "컨펌은 다이얼로그 중 '정말 할까요?'를 묻는 용도의 모달 다이얼로그다." },
    { slug: "backdrop", diff: "백드롭은 showModal()로 연 모달 다이얼로그 뒤에 생기는 막(::backdrop)이다. show()로 연 모달리스 다이얼로그에는 생기지 않는다(MDN)." },
    { slug: "permission-priming", diff: "권한 요청 사전 안내는 시스템 권한 창 앞에 오는 앱의 설명 화면과 그 순서를 말한다. 다이얼로그는 대화를 나누는 창이라는 부품 이름이다." },
  ],
  prompts: {
    ko: "고객 상담 창을 모달리스 다이얼로그로 만들어 줘. 뒤 화면은 막지 말고 오른쪽 아래에 띄워서 상담하면서 상품 페이지를 계속 볼 수 있게. <dialog>를 show()로 열고 제목은 aria-labelledby로 연결, 열리면 입력칸에 초점, Esc로 닫히면 '상담' 버튼으로 초점을 돌려줘.",
    en: "Build the customer-support window as a modeless (non-modal) dialog: don't block the page, place it in the bottom-right so users can keep browsing while chatting. Open a <dialog> with show(), label it with aria-labelledby, focus the input on open, and on Esc close it and return focus to the 'Support' button.",
    wrong: [
      { text: "상담 창을 모달로 띄워 줘", slug: "modal", why: "뒤 화면을 막는 모달 다이얼로그가 나와 상담하면서 상품을 볼 수 없다. 막지 않으려면 '모달리스 다이얼로그'라고 말한다." },
      { text: "상담 팝업 띄워 줘", slug: "popup", why: "새 브라우저 창이나 이벤트 레이어 팝업이 나올 수 있다. '뒤 화면을 막지 않는 다이얼로그'처럼 성질까지 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<dialog> 하나로 두 성질을 다 만든다: showModal()은 모달, show()는 모달리스.",
      "<form method=\"dialog\"> 안의 버튼은 스크립트 없이 창을 닫는다.",
    ],
    aria: [
      "<dialog>는 role=\"dialog\"로 읽히고, showModal()로 열면 aria-modal=\"true\"가 함께 적용된다(뒤 화면 inert).",
      "이름은 aria-labelledby로 창 제목에 연결한다.",
    ],
    keyboard: [
      "모달: 열리면 창 안으로 초점, Tab은 창 안에서만 돌고 Esc로 닫히며 연 버튼으로 초점이 돌아간다.",
      "모달리스: Tab으로 창 밖을 오갈 수 있다. Esc 닫기와 초점 복귀는 직접 만든다.",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    { title: "HTML Living Standard — The dialog element", url: "https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element" },
    { title: "MDN — <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
    { title: "MDN — ARIA: dialog role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/dialog_role" },
    { title: "MDN — aria-modal", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-modal" },
  ],
};

export default term;
