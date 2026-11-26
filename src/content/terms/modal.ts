import type { Term } from "../schema";

const term: Term = {
  slug: "modal",
  nameKo: "모달",
  nameEn: "Modal dialog",
  category: "components",
  subcategory: "overlay",
  aliases: ["모달 창", "모달 다이얼로그", "다이얼로그", "대화 상자", "modal", "dialog", "modal dialog", "확인 창"],
  tagline: "뒤 화면을 막고 먼저 답하게 하는 다이얼로그",
  summary:
    "뒤 화면을 막는 다이얼로그(모달 다이얼로그). 창을 닫거나 답하기 전에는 뒤의 내용을 조작할 수 없다. 흔히 화면 가운데 뜨지만, '모달'은 위치가 아니라 뒤를 막는다는 성질을 말한다.",
  usage: [
    "삭제 확인처럼 하던 일을 멈추고 먼저 답해야 할 때.",
    "짧은 입력(이름 바꾸기 등)을 지금 화면을 떠나지 않고 받을 때.",
    "흐름을 끊으므로 꼭 멈춰야 할 때만 쓴다. 알리기만 하면 되는 일에는 쓰지 않는다.",
  ],
  confusables: [
    { slug: "scale-in", diff: "스케일 인은 모달이 조금 작은 크기(애틀래시안 95%, 머티리얼 디자인 2 80%)에서 커지며 나타나는 움직임이다. 모달은 그 창(부품)이다." },
    { slug: "bottom-sheet", diff: "가운데 모달 다이얼로그와 달리 바텀시트는 아래에서 올라온다. 바텀시트도 뒤를 막으면 모달(모달 바텀시트)이다." },
    { slug: "popup", diff: "'팝업'은 새 브라우저 창부터 작은 겹침 창까지 뭉뚱그린 말이다. 뒤를 막는 창이면 모달이라고 부른다." },
    { slug: "popover", diff: "팝오버는 누른 요소 옆에 붙어 뜨고 뒤를 막지 않는다." },
    { slug: "alert", diff: "알럿은 경고·확인 전용 모달이라 바깥을 눌러도 닫히지 않는다. 모달은 입력 등 더 넓은 용도." },
    { slug: "dialog", diff: "모달은 다이얼로그의 한 성질이다. 정확한 이름은 '모달 다이얼로그'이고, 뒤를 막지 않는 모달리스 다이얼로그도 있다." },
    { slug: "confirm", diff: "컨펌은 실행 전에 예/아니오를 묻는 모달이다. 모달은 뒤를 막는 성질이라 입력 폼 같은 다른 용도도 있다." },
    { slug: "command-palette", diff: "커맨드 팔레트는 검색칸 하나와 명령 목록만 있는 가벼운 모달로, 단축키로 열고 Esc로 금세 닫는다." },
    { slug: "lightbox", diff: "라이트박스는 사진을 크게 보여 주고 사진끼리 넘기는 데 특화된 모달이다." },
    { slug: "side-sheet", diff: "사이드 시트는 가운데가 아니라 옆에 붙어 본문을 일부만 가리는 판이다. 모달은 가운데 떠서 흐름을 멈춘다." },
    { slug: "backdrop", diff: "백드롭은 모달 뒤에 깔려 나머지 화면을 덮는 반투명 막이다. 모달은 창 자체이고, 뒤를 실제로 막는 것은 막이 아니라 showModal()이 만드는 inert다(MDN)." },
    { slug: "cookie-banner", diff: "GOV.UK 쿠키 동의 배너는 페이지 맨 위 구역(role=\"region\")이라 뒤 내용을 막지 않는다. 모달은 뒤를 막고 먼저 답하게 한다." },
    { slug: "figure-ground", diff: "전경-배경은 모달이 앞에 떠 보이게 하는 지각 원리(대비·그림자·어두운 뒤)이고, 모달은 실제로 뒤를 막고 응답을 받는 창 부품이다." },
    { slug: "nagging", diff: "반복 간섭은 거절해도 같은 요청으로 계속 끼어드는 다크 패턴이다. 모달로 띄우면 할 일을 할 때마다 같은 요청에 막혀 답해야 한다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "메모 삭제 버튼을 누르면 '메모를 삭제할까요?' 모달을 띄워 줘. 뒤 화면은 어둡게 막고, <dialog>를 showModal()로 열어 Esc로 닫히게, 닫히면 삭제 버튼으로 초점이 돌아가게 해 줘.",
    en: "When 'Delete note' is pressed, open a 'Delete this note?' modal. Dim and block the page behind it, open a <dialog> with showModal() so Esc closes it, and return focus to the delete button afterwards.",
    wrong: [
      { text: "팝업 띄워 줘", slug: "popup", why: "새 창, 모달, 툴팁 중 무엇이 나올지 모른다. 가운데서 뒤를 막는 창이면 모달이라고 말한다." },
      { text: "아래에서 확인 창 띄워 줘", slug: "bottom-sheet", why: "바텀시트가 나온다. 가운데서 묻는 창이면 모달이라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<dialog>를 showModal()로 연다(또는 role=\"dialog\" aria-modal=\"true\").",
      "<form method=\"dialog\"> 안의 버튼은 스크립트 없이 창을 닫는다.",
    ],
    aria: [
      "aria-labelledby로 창 제목을 이름으로 연결한다.",
      "열려 있는 동안 뒤 화면은 조작·읽기가 막혀야 한다(showModal() 또는 inert).",
    ],
    keyboard: [
      "열리면 창 안 첫 요소로 초점이 가고, Tab·Shift+Tab은 창 안에서만 돈다.",
      "Esc로 닫고, 닫히면 창을 연 버튼으로 초점이 돌아간다.",
    ],
  },
  sources: [
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    { title: "MDN — <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
    { title: "Material Design 3 — Dialogs", url: "https://m3.material.io/components/dialogs/overview" },
  ],
};

export default term;
