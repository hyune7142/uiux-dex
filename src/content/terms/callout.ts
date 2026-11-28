import type { Term } from "../schema";

const term: Term = {
  slug: "callout",
  nameKo: "콜아웃",
  nameEn: "Callout (inline notice)",
  category: "components",
  subcategory: "feedback",
  aliases: ["안내 상자", "알림 상자", "팁 상자", "참고 상자", "주의 상자", "인셋 텍스트", "강조 상자", "callout", "inline notice", "inline notification", "admonition", "inset text", "section message", "note box"],
  tagline: "글 사이에 늘 붙어 있는 '참고·주의' 안내 상자",
  summary:
    "본문 내용 사이에 끼워 둔 색 상자로, 그 자리와 관련된 참고·팁·주의를 미리 알려 준다(문서의 'ℹ 참고', '⚠ 주의' 상자). 누가 무엇을 해서 뜨는 게 아니라 페이지와 함께 처음부터 있고, 닫을 수 없다. 카본 디자인 시스템의 알림 종류 중 '콜아웃'이 바로 이것으로 — 버튼·입력칸 위처럼 관련된 곳 가까이에 두고, 정보·주의 상태만 쓰며 동작 버튼이 없다. GOV.UK는 왼쪽 굵은 선의 '인셋 텍스트'로 본문과 구별한다. 배너가 '지금 생긴 상태'를 알리는 띠라면, 콜아웃은 '미리 알아 두면 좋은 것'을 담는다.",
  usage: [
    "신청서·결제 버튼 바로 위 '제출하면 수정할 수 없어요'처럼 실수를 막는 미리 알림.",
    "도움말·문서 글 속의 팁·주의·예외 상황.",
    "한 화면에 하나둘만. 콜아웃이 많아지면 아무것도 눈에 띄지 않는다.",
  ],
  confusables: [
    { slug: "banner", diff: "배너는 '오프라인이에요'처럼 지금 생긴 상태를 페이지 맨 위 띠로 알리고 해결되면 사라진다. 콜아웃은 그 자리 내용에 대한 안내로 늘 붙어 있다." },
    { slug: "alert", diff: "알럿은 화면을 막고 확인을 받는 창이다. 콜아웃은 막지 않고 본문 속에 조용히 놓여 읽고 지나가게 한다." },
    { slug: "inline-error", diff: "인라인 오류는 입력이 틀린 '뒤'에 그 칸에 붙는다. 콜아웃은 틀리기 '전'에 미리 알려 둔다." },
    { slug: "quote", diff: "인용문은 다른 사람·출처의 말을 옮겨 오고 출처를 붙인다. 콜아웃은 이 문서가 스스로 강조하는 안내 상자다." },
    { slug: "chart-annotation", diff: "차트 주석은 차트의 특정 점·시점·구간에 붙는 짧은 설명이다. 콜아웃은 페이지 본문 안의 안내 상자." },
  ],
  prompts: {
    ko: "환불 신청 '제출' 버튼 바로 위에 주의 콜아웃을 넣어 줘. 왼쪽 굵은 선 + 옅은 바탕의 상자에 ⚠ 아이콘, 굵은 '제출하면 고칠 수 없어요'와 한 줄 설명. 닫기 버튼은 없이 늘 보이게, 실시간 알림(role=\"alert\")은 쓰지 말고 <aside>나 일반 글로 둬.",
    en: "Put a warning callout right above the refund 'Submit' button: a box with a thick left border and tinted background, a ⚠ icon, bold 'You can't edit this after submitting' and one line of detail. No close button, always visible; don't use a live region (role=\"alert\") — keep it as an <aside> or plain content.",
    wrong: [
      { text: "제출 버튼 위에 경고 띄워 줘", slug: "alert", why: "확인을 눌러야 닫히는 알럿 창이 나올 수 있다. 본문 속 상자면 '콜아웃(인라인 안내 상자)'." },
      { text: "주의 배너 넣어 줘", slug: "banner", why: "페이지 맨 위 전체 폭 띠가 나와 버튼과 멀어진다. 관련 자리 바로 곁이면 콜아웃." },
    ],
  },
  anatomy: {
    markup: ["<aside> 또는 <div> 안에 아이콘(aria-hidden) + 굵은 제목 + 설명. 왼쪽 선·바탕색으로 본문과 구별.", "아이콘 뜻은 글로도: '주의:'·'참고:' 같은 머리글."],
    aria: [
      "처음부터 있는 내용이라 role=\"alert\"·aria-live를 쓰지 않는다(읽기 순서대로 읽힌다).",
      "본문을 돕는 곁글이면 role=\"note\"(ARIA)를 쓸 수 있다.",
    ],
    keyboard: ["키 조작은 없다. 안의 링크만 Tab으로 닿는다."],
  },
  sources: [
    { title: "Carbon Design System — Notification (callout)", url: "https://carbondesignsystem.com/components/notification/usage/" },
    { title: "GOV.UK Design System — Inset text", url: "https://design-system.service.gov.uk/components/inset-text/" },
    { title: "Atlassian Design System — Section message", url: "https://atlassian.design/components/section-message/" },
    { title: "WAI-ARIA 1.2 — note role", url: "https://www.w3.org/TR/wai-aria-1.2/#note" },
  ],
};

export default term;
