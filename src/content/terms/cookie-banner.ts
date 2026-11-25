import type { Term } from "../schema";

const term: Term = {
  slug: "cookie-banner",
  nameKo: "쿠키 동의 배너",
  nameEn: "Cookie banner",
  category: "components",
  subcategory: "feedback",
  aliases: ["쿠키 배너", "쿠키 동의", "쿠키 동의 배너", "쿠키 알림", "쿠키 팝업", "cookie banner", "cookie consent", "consent banner"],
  tagline: "꼭 필요하지 않은 쿠키를 받을지 거절할지 묻는 띠",
  summary:
    "서비스가 동작하는 데 꼭 필요하지 않은 쿠키를 사용자가 받거나 거절하게 하는 띠. GOV.UK는 <body> 바로 다음, '본문 바로가기' 링크보다 앞에 두고 'Accept analytics cookies'(분석 쿠키 받기)·'Reject analytics cookies'(분석 쿠키 거절) 버튼과 'View cookies'(쿠키 보기) 링크를 담는다. 고르면 '분석 쿠키를 받았어요. 언제든 쿠키 설정을 바꿀 수 있어요' 같은 확인 글과 'Hide cookie message'(쿠키 메시지 숨기기) 버튼을 보일 수 있다. NSW 디자인 시스템은 쿠키 동의를 배너와 세부 설정 대화 상자로 관리한다.",
  usage: [
    "서비스가 사용자 기기에 쿠키를 하나라도 둘 때(GOV.UK). 꼭 필요하지 않은 쿠키는 받기·거절을 고르게 해야 하고, 필수 쿠키만 쓰면 배너를 두지 않을 수도 있지만 필수 쿠키를 쓴다는 것은 알려야 한다(GOV.UK Option 1).",
    "화면 위에 붙여 두지(sticky) 않는다 — 초점이 간 내용을 가리지 않게 하려는 것이다(GOV.UK).",
    "종류별로 고르게 하려면 쿠키 페이지(GOV.UK 'View cookies')나 세부 설정 대화 상자(NSW)로 따로 연다.",
  ],
  confusables: [
    { slug: "banner", diff: "배너는 '오프라인이에요'처럼 지금 생긴 상태를 알리는 띠다. 쿠키 동의 배너는 쿠키를 받을지 거절할지 답을 받는 띠로, 고르면 확인 글로 바뀌고 숨길 수 있다(GOV.UK)." },
    { slug: "modal", diff: "모달은 뒤 화면을 막고 먼저 답하게 한다. GOV.UK 쿠키 배너는 페이지 맨 위의 구역(role=\"region\")이라 뒤 내용을 막지 않는다." },
  ],
  prompts: {
    ko: "첫 방문에 쿠키 동의 배너를 띄워 줘. <body> 바로 다음(본문 바로가기 링크보다 앞)에 role=\"region\" aria-label=\"이 서비스의 쿠키\" 구역을 두고, '분석 쿠키 받기'·'분석 쿠키 거절' 버튼과 '쿠키 보기' 링크. 고르면 '분석 쿠키를 받았어요. 언제든 쿠키 설정을 바꿀 수 있어요' 확인 글로 바꾸고 초점을 그 글로(tabindex=\"-1\"), '쿠키 메시지 숨기기' 버튼으로 닫게. 화면에 고정(sticky)하지 마.",
    en: "Show a cookie banner on the first visit: right after <body> (before the skip link) add a role=\"region\" aria-label=\"Cookies on this service\" area with 'Accept analytics cookies' and 'Reject analytics cookies' buttons and a 'View cookies' link. After a choice, replace it with 'You've accepted analytics cookies. You can change your cookie settings at any time.', move focus to that message (tabindex=\"-1\"), and close it with a 'Hide cookie message' button. Don't make it sticky.",
    wrong: [
      { text: "쿠키 동의 팝업 띄워 줘", slug: "popup", why: "페이지를 덮는 레이어 팝업이 나올 수 있다. GOV.UK처럼 맨 위 띠로 두려면 '쿠키 동의 배너'." },
      { text: "맨 위에 공지 배너 넣어 줘", slug: "banner", why: "알리기만 하는 띠가 나와 받기·거절 버튼과 고른 뒤 확인 글이 빠진다." },
    ],
  },
  anatomy: {
    markup: [
      "<body> 바로 다음, '본문 바로가기' 링크 앞에 둔다(GOV.UK).",
      "제목 + 설명 + 받기·거절 버튼 + 쿠키 보기 링크. 고른 뒤에는 확인 글 + '쿠키 메시지 숨기기' 버튼(GOV.UK).",
    ],
    aria: [
      "role=\"region\" aria-label=\"Cookies on [서비스 이름]\"(GOV.UK).",
      "고른 뒤 스크립트로 확인 글을 보이면 초점을 확인 글로 옮기고, 확인 글에 tabindex=\"-1\"과 role=\"alert\"를 준다(GOV.UK).",
    ],
    keyboard: [
      "Tab으로 버튼·링크를 옮기고 Enter·Space로 고른다. 고르면 초점이 확인 글로 간다(GOV.UK).",
      "이 사전의 체험: '쿠키 메시지 숨기기'를 누르면 배너가 사라지고 '배너 다시 보기' 버튼으로 초점이 간다.",
    ],
  },
  sources: [
    { title: "GOV.UK Design System — Cookie banner", url: "https://design-system.service.gov.uk/components/cookie-banner/" },
    { title: "NSW Design System — Cookie consent", url: "https://designsystem.nsw.gov.au/components/cookie-consent" },
  ],
};

export default term;
