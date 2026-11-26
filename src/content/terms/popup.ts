import type { Term } from "../schema";

const term: Term = {
  slug: "popup",
  nameKo: "팝업",
  nameEn: "Pop-up (layer pop-up)",
  category: "components",
  subcategory: "overlay",
  aliases: ["팝업 창", "레이어 팝업", "이벤트 팝업", "공지 팝업", "popup", "pop-up", "popup window", "오늘 하루 보지 않기", "exit-intent popup"],
  tagline: "페이지 위에 겹쳐 뜨는 공지·이벤트 창(뭉뚱그린 말)",
  summary:
    "원래는 새 브라우저 창(팝업 창)을 뜻했고, 지금 국내 웹에서는 페이지 위에 겹쳐 뜨는 공지·이벤트 창(레이어 팝업)을 주로 가리킨다. 모양과 동작이 여러 가지라 정확한 이름이 아니다.",
  usage: [
    "레이어 팝업: 이벤트·점검 공지를 첫 방문에 보여 주고 '오늘 하루 보지 않기'로 끌 수 있게 할 때.",
    "팝업 창(window.open): 결제·본인 인증처럼 별도 창이 꼭 필요할 때. 브라우저가 막을 수 있다.",
    "AI·동료에게는 '팝업' 대신 뒤를 막는지(모달), 누른 곳 옆에 붙는지(팝오버) 같은 정확한 이름을 쓴다.",
  ],
  confusables: [
    { slug: "modal", diff: "모달은 뒤 화면을 막고 답을 받는 창이다. 팝업은 뒤를 막지 않는 공지 창부터 새 브라우저 창까지 뭉뚱그린 말." },
    { slug: "popover", diff: "팝오버는 누른 요소 옆에 붙어 뜨고, 레이어 팝업은 페이지에 들어오면 정해진 자리에 뜬다." },
    { slug: "banner", diff: "배너는 페이지 위쪽에 붙은 안내 띠라 내용을 가리지 않는다. 레이어 팝업은 내용 위를 덮는다." },
    { slug: "dialog", diff: "다이얼로그는 정확한 이름(모달·모달리스 성질까지), 팝업은 여러 창을 뭉뚱그린 말이다." },
    { slug: "lightbox", diff: "라이트박스는 사용자가 사진을 눌러야 열리는 크게 보기 창이다. 레이어 팝업은 누르지 않아도 페이지가 띄운다." },
    { slug: "nagging", diff: "반복 간섭은 이미 거절한 요청을 팝업 등으로 또 띄우는 다크 패턴이다. 전자상거래법 제21조의2 제1항 제5호가 '팝업창 등을 통하여 반복적으로 요구'를 정한다." },
  ],
  prompts: {
    ko: "첫 화면에 들어오면 오른쪽 아래에 '점검 안내' 레이어 팝업을 띄워 줘. 뒤 화면은 막지 않는 비모달 대화 상자(role=\"dialog\")로, 닫기 버튼과 '오늘 하루 보지 않기' 체크박스를 넣고, 열리면 팝업 안으로 초점을 옮겼다가 닫히면 원래 자리로 돌려줘.",
    en: "On the home page, show a 'Maintenance notice' layer pop-up in the bottom-right corner. Make it a non-modal dialog (role=\"dialog\") that doesn't block the page, with a close button and a 'Don't show again today' checkbox. Move focus into it on open and restore focus when it closes.",
    wrong: [
      { text: "팝업 띄워 줘", slug: "modal", why: "가운데서 뒤를 막는 모달이 나오기 쉽다. 막지 않는 공지 창이면 '비모달 레이어 팝업'이라고 말한다." },
      { text: "새 창으로 팝업", why: "window.open으로 새 브라우저 창이 열려 팝업 차단에 걸린다." },
    ],
  },
  anatomy: {
    markup: [
      "레이어 팝업: <dialog>를 show()(비모달)로 열고 위치를 정한다. 뒤를 막아야 하면 그건 모달이다.",
      "'오늘 하루 보지 않기'는 진짜 <input type=\"checkbox\">.",
    ],
    aria: ["role=\"dialog\" + aria-labelledby. 비모달이라 aria-modal은 쓰지 않는다.", "누르면 팝업을 여는 버튼에는 aria-haspopup=\"dialog\"를 줄 수 있다."],
    keyboard: ["열리면 팝업 안으로 초점, Esc로 닫고 원래 자리로 초점 복귀.", "비모달이라 Tab으로 팝업 밖으로 나갈 수 있다."],
  },
  sources: [
    { title: "Nielsen Norman Group — Popups: 10 Problematic Trends and Best Practices", url: "https://www.nngroup.com/articles/popups/" },
    { title: "MDN — Window: open() method", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/open" },
    { title: "MDN — aria-haspopup", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-haspopup" },
    { title: "MDN — <dialog>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog" },
    { title: "Nielsen Norman Group — 10 Ways to Use Exit-Intent Popups to Improve UX", url: "https://www.nngroup.com/articles/exit-intent-good-ux/" },
  ],
};

export default term;
