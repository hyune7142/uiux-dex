import type { Term } from "../schema";

const term: Term = {
  slug: "alert",
  nameKo: "알럿",
  nameEn: "Alert dialog",
  category: "components",
  subcategory: "overlay",
  aliases: ["알럿 창", "경고창", "알림창", "경고 대화 상자", "alert", "alert dialog", "alertdialog", "확인 창", "window.alert"],
  tagline: "중요한 경고를 알리고 답해야 닫히는 창",
  summary: "되돌릴 수 없는 일이나 급한 문제를 알리고, 사용자가 답해야 닫히는 경고 창. 모달 다이얼로그의 한 종류로, 바깥을 눌러도 닫히지 않는다.",
  usage: [
    "계정 삭제·결제 취소처럼 되돌릴 수 없는 동작 바로 앞에서 확인받을 때.",
    "세션 만료처럼 지금 꼭 알아야 하는 문제를 알릴 때.",
    "자주 띄우면 읽지 않고 누르게 된다. 결과 확인은 토스트로 충분하다.",
  ],
  confusables: [
    { slug: "modal", diff: "알럿은 경고·확인 전용 모달이라 바깥을 눌러도 닫히지 않고 답을 받아야 한다. 일반 모달은 입력 등 여러 용도." },
    { slug: "toast", diff: "알럿은 답해야 닫히고 흐름을 막는다. 토스트는 막지 않고 저절로 사라진다." },
    { slug: "dialog", diff: "알럿은 다이얼로그 중 경고·확인 전용인 모달 다이얼로그다." },
    { slug: "confirm", diff: "컨펌은 실행 전에 '할까요?'를 묻고 실행·취소 두 답을 받는다. 알럿은 알리는 창이라 버튼 하나로도 닫힌다. 되돌릴 수 없는 확인은 둘이 겹쳐 알럿 대화 상자로 만든다." },
    { slug: "inline-error", diff: "입력 실수는 알럿으로 막지 않고 칸 곁의 인라인 오류 메시지로 알린다." },
    { slug: "callout", diff: "콜아웃은 막지 않고 본문 속에 늘 놓인 참고·주의 상자다. 알럿은 화면을 막고 확인을 받는다." },
    { slug: "error-summary", diff: "오류 요약은 페이지 안에 놓인 상자라 막지 않고, 링크로 틀린 칸에 바로 간다. 알럿은 화면을 막고 답해야 닫힌다." },
  ],
  prompts: {
    ko: "계정 삭제 버튼을 누르면 '계정을 삭제할까요? 되돌릴 수 없어요' 알럿 대화 상자를 띄워 줘. role=\"alertdialog\"로 만들고 제목은 aria-labelledby, 설명은 aria-describedby로 연결해 줘. 열리면 '취소'에 초점, 바깥을 눌러도 닫히지 않게, Esc는 취소와 같게.",
    en: "When 'Delete account' is pressed, open an alert dialog: 'Delete your account? This can't be undone.' Use role=\"alertdialog\" with aria-labelledby for the title and aria-describedby for the message. Focus 'Cancel' on open, don't close on outside click, and treat Esc as Cancel.",
    wrong: [
      { text: "삭제 전에 알림 띄워 줘", slug: "toast", why: "잠깐 뜨는 알림(토스트)이 나와 확인 없이 삭제될 수 있다. 답을 받아야 하면 알럿이라고 말한다." },
      { text: "삭제 확인 모달", slug: "modal", why: "일반 모달이 나와 바깥 누르기로 닫히는 등 경고 성격이 약해진다." },
    ],
  },
  anatomy: {
    markup: ["<dialog role=\"alertdialog\">를 showModal()로 연다.", "버튼은 '취소'와 '삭제'처럼 동작 이름으로. '확인/취소'만으로는 무엇을 하는지 모른다."],
    aria: [
      "aria-labelledby(제목) + aria-describedby(경고 내용) — 화면 낭독기가 열리자마자 내용까지 읽는다.",
      "role=\"alert\"(창 없이 소리 내 읽기만 하는 알림 영역)와는 다르다.",
    ],
    keyboard: ["열리면 되돌릴 수 있는 쪽 버튼('취소')에 초점.", "Tab은 창 안에서만 돌고, Esc는 취소와 같다."],
  },
  sources: [
    { title: "WAI-ARIA APG — Alert and Message Dialogs Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/" },
    { title: "WAI-ARIA 1.2 — alert role", url: "https://www.w3.org/TR/wai-aria-1.2/#alert" },
    { title: "MDN — <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
  ],
};

export default term;
