import type { Term } from "../schema";

const term: Term = {
  slug: "confirm",
  nameKo: "컨펌",
  nameEn: "Confirmation dialog",
  category: "components",
  subcategory: "overlay",
  aliases: ["컨펌 창", "컨펌창", "확인 대화 상자", "확인 다이얼로그", "confirm", "confirm dialog", "confirmation dialog", "window.confirm", "예 아니오 창", "정말 할까요 창", "재확인 창", "확인 창", "popconfirm"],
  tagline: "실행하기 전에 '정말 할까요?'를 묻는 확인 창",
  summary:
    "사용자가 누른 동작을 실제로 하기 전에 '정말 ~할까요?'를 묻고, 실행·취소 두 답 중 하나를 받는 모달 다이얼로그. 다이얼로그의 한 용도다. 알리기만 하는 알럿(버튼 하나로 닫음)과 달리 할지 말지를 고르게 한다. 되돌릴 수 없는 위험한 동작이면 알럿 대화 상자(role=\"alertdialog\")로 만든다 — 그래서 '삭제 확인'은 알럿이자 컨펌이다.",
  table: {
    head: ["구분", "알럿", "컨펌", "실행 취소(스낵바)"],
    rows: [
      ["하는 일", "알린다", "할지 말지 묻는다", "일단 하고 되돌릴 기회를 준다"],
      ["버튼", "보통 '확인' 하나(위험 확인이면 둘)", "실행·취소 둘", "'실행 취소' 하나"],
      ["브라우저 기본", "window.alert()", "window.confirm()", "없음"],
      ["역할", "role=\"alertdialog\"", "role=\"dialog\" (위험하면 alertdialog)", "role=\"status\""],
      ["흐름", "막는다", "막는다", "막지 않는다"],
    ],
  },
  usage: [
    "결제·전송·삭제처럼 되돌릴 수 없거나 비용이 큰 동작 직전에 한 번 더 확인받을 때.",
    "버튼은 '확인/취소' 대신 동작 이름('주문 확정', '돌아가기')으로 쓴다 — 읽지 않고 눌러도 무엇이 일어나는지 안다(닐슨 노먼 그룹).",
    "자주 묻으면 습관처럼 '예'를 누른다. 되돌릴 수 있는 동작은 묻지 말고 실행한 뒤 스낵바로 실행 취소를 준다.",
    "앤트 디자인의 Popconfirm은 확인을 말풍선(bubble)으로 띄우는 작은 컨펌으로, 화면 전체를 덮는 confirm 창보다 가볍다고 설명한다(별칭 'popconfirm').",
  ],
  confusables: [
    { slug: "alert", diff: "알럿은 급한 내용을 알리는 창(버튼 하나로도 닫힘)이고, 컨펌은 실행 전에 예/아니오를 묻는다. 위험한 확인은 둘이 겹쳐 알럿 대화 상자로 만든다." },
    { slug: "dialog", diff: "다이얼로그는 따로 뜨는 창 전체 이름이고, 컨펌은 그중 '할까요?'를 묻는 용도의 모달 다이얼로그다." },
    { slug: "modal", diff: "모달은 뒤 화면을 막는 성질이다. 컨펌은 늘 모달이지만, 모달이 모두 컨펌은 아니다(입력 폼·로그인 창 등)." },
    { slug: "snackbar", diff: "스낵바의 실행 취소는 묻지 않고 먼저 실행한 뒤 되돌릴 기회를 준다. 되돌릴 수 있으면 컨펌보다 흐름을 덜 막는다." },
    { slug: "review-screen", diff: "검토 화면은 넣은 답 전체를 모아 보여 주고 고치게 하는 화면 한 장이다. 컨펌은 '정말 할까요?'를 묻는 작은 창 하나다." },
    { slug: "undo", diff: "실행 취소는 먼저 실행하고 나중에 되돌리게 한다 — ui-patterns.com은 실행 취소를 뜻하면서 경고를 쓰지 말라고 한다. 컨펌은 실행하기 전에 묻고 흐름을 막는다." },
    { slug: "slips-and-mistakes", diff: "실수와 착오는 확인 창이 막으려는 오류의 갈래다. NN/g는 매번 묻는 확인 창은 습관적으로 눌러 오히려 오류를 늘린다며 다른 방법과 함께 쓰라고 한다." },
    { slug: "hard-to-cancel", diff: "해지 방해는 확인을 겹겹이 늘리거나 붙잡는 제안을 끼워 해지를 늦추는 다크 패턴이다. 컨펌 한 번은 괜찮지만, FTC는 해지를 부당하게 늦추는 붙잡기 시도를 하지 말라고 쓴다." },
    { slug: "confirmshaming", diff: "거절 망신 주기(confirmshaming)는 영어 이름이 비슷하지만 컨펌 창이 아니라, 거절 보기의 문구로 수치심을 건드리는 다크 패턴이다. 컨펌의 취소 버튼은 '돌아가기'처럼 중립적으로 쓴다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "'주문 확정' 버튼을 누르면 컨펌 다이얼로그를 띄워 줘. 제목 '주문을 확정할까요?', 설명 '확정하면 결제가 바로 진행돼요'. <dialog>를 showModal()로 열고 aria-labelledby·aria-describedby를 연결, 버튼은 '돌아가기'와 '주문 확정'. 열리면 '돌아가기'에 초점, Esc는 돌아가기와 같게, 닫히면 원래 버튼으로 초점을 돌려줘.",
    en: "When 'Place order' is pressed, open a confirmation dialog: title 'Place this order?', description 'Payment will be processed right away.' Use <dialog> with showModal(), aria-labelledby and aria-describedby, and two buttons, 'Go back' and 'Place order'. Focus 'Go back' on open, treat Esc as Go back, and return focus to the trigger on close.",
    wrong: [
      { text: "주문 전에 알럿 띄워 줘", slug: "alert", why: "'확인' 버튼 하나뿐인 알림 창이 나와 취소할 길이 없을 수 있다. 할지 말지 물으려면 '컨펌(확인 대화 상자)'이라고 말한다." },
      { text: "window.confirm으로 물어봐 줘", why: "브라우저 기본 창은 모양·버튼 글자('확인/취소')를 바꿀 수 없다. 동작 이름 버튼이 필요하면 <dialog>로 만든다." },
    ],
  },
  anatomy: {
    markup: [
      "<dialog>를 showModal()로 연다. <form method=\"dialog\">의 두 버튼 value로 어느 답인지 받는다(returnValue).",
      "실행 버튼은 동작 이름 + 주 버튼 모양, 취소는 보조 버튼 모양.",
    ],
    aria: [
      "aria-labelledby(질문) + aria-describedby(결과 설명) — 열리자마자 무엇을 묻는지 읽힌다.",
      "되돌릴 수 없는 위험한 확인이면 role=\"alertdialog\"(알럿 대화 상자)로 만든다.",
    ],
    keyboard: [
      "열리면 안전한 쪽('돌아가기')에 초점. Tab은 창 안에서만 돌고 Esc는 취소와 같다.",
      "닫히면 창을 연 버튼으로 초점이 돌아간다.",
    ],
  },
  sources: [
    { title: "Nielsen Norman Group — Confirmation Dialogs Can Prevent User Errors", url: "https://www.nngroup.com/articles/confirmation-dialog/" },
    { title: "WAI-ARIA APG — Alert and Message Dialogs Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/" },
    { title: "WAI-ARIA APG — Dialog (Modal) Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    { title: "MDN — Window: confirm() method", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm" },
    { title: "MDN — Window: alert() method", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/alert" },
    { title: "Ant Design — Popconfirm", url: "https://ant.design/components/popconfirm" },
  ],
};

export default term;
