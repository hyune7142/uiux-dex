import type { Term } from "../schema";

const term: Term = {
  slug: "banner",
  nameKo: "배너",
  nameEn: "Banner (notification banner)",
  category: "components",
  subcategory: "feedback",
  aliases: ["안내 배너", "알림 배너", "공지 띠", "안내 띠", "상단 배너", "banner", "notification banner", "announcement bar", "system banner"],
  tagline: "문제가 풀리거나 닫을 때까지 남아 있는 안내 띠",
  summary:
    "페이지 위쪽이나 내용 사이에 붙어 중요한 상태·안내를 알리는 띠. 저절로 사라지지 않고, 문제가 풀리거나 사용자가 닫을 때까지 남는다. 이 사전에서 배너는 광고 그림(광고 배너)이 아니라 안내 띠를 말한다.",
  usage: [
    "'오프라인이에요', '결제 수단이 만료됐어요 — 업데이트'처럼 해결될 때까지 알고 있어야 하는 상태.",
    "서비스 점검 예고처럼 사이트 전체에 걸친 공지.",
    "광고용 그림 띠도 '배너'라고 부르니, AI에게는 '안내 배너'·'알림 배너'라고 말한다.",
  ],
  confusables: [
    { slug: "toast", diff: "배너는 닫거나 해결될 때까지 남고, 토스트는 몇 초 뒤 저절로 사라진다." },
    { slug: "hero", diff: "배너는 좁은 안내 띠, 히어로는 첫 화면 대부분을 차지하는 소개 구역이다." },
    { slug: "popup", diff: "배너는 페이지에 붙어 내용을 가리지 않는다. 레이어 팝업은 내용 위를 덮는다." },
    { slug: "header", diff: "배너는 상황에 따라 나타나는 안내 띠, 헤더는 로고·메뉴가 늘 있는 맨 위 영역이다." },
    { slug: "callout", diff: "콜아웃은 본문 속 관련 자리에 처음부터 놓인 참고·주의 상자로 닫지 않는다. 배너는 지금 생긴 상태를 맨 위 띠로 알리고 해결되면 사라진다." },
    { slug: "cookie-banner", diff: "쿠키 동의 배너는 쿠키를 받을지 거절할지 답을 받는 띠로, 고르면 확인 글로 바뀌고 숨길 수 있다(GOV.UK). 배너는 지금 생긴 상태를 알리는 띠다." },
    { slug: "banner-blindness", diff: "배너 맹시는 광고처럼 보이는 것을 건너뛰는 현상이고, 배너(안내 배너)는 상태·공지를 알리는 UI 부품이다. 이 사전의 설명: 안내 배너를 광고처럼 꾸미거나 광고 자리에 두면 배너 맹시로 지나칠 수 있다." },
    { slug: "disguised-ads", diff: "위장 광고는 광고를 인터페이스 요소나 원래 콘텐츠처럼 꾸미는 다크 패턴이다(deceptive.design). 광고를 안내 배너처럼 보이게 하면 여기에 든다 — 이 사전의 설명." },
    { slug: "cta-section", diff: "CTA 구역은 이야기 끝에서 핵심 행동 버튼을 내미는 구역이고, 배너는 공지·광고를 알리는 좁은 띠다." },
  ],
  prompts: {
    ko: "연결이 끊기면 페이지 맨 위에 '오프라인이에요. 연결되면 자동으로 저장돼요' 알림 배너를 띄워 줘. 저절로 사라지지 않고 연결되면 없어지게, '다시 시도' 버튼과 닫기 버튼을 넣어 줘. 미리 둔 role=\"status\" 영역에 넣어 화면 낭독기가 읽게 해 줘.",
    en: "When the connection drops, show a notification banner at the top: 'You're offline. Changes will save when you reconnect.' It stays until the connection returns, with 'Retry' and close buttons. Render it inside an existing role=\"status\" region so screen readers announce it.",
    wrong: [
      { text: "오프라인이면 배너 넣어 줘", why: "광고 그림 같은 배너가 나올 수 있다. '안내 배너(알림 띠)'라고 말한다." },
      { text: "오프라인 알림 띄워 줘", slug: "toast", why: "몇 초 뒤 사라지는 토스트가 나와 오프라인인 동안 알 수 없다." },
    ],
  },
  anatomy: {
    markup: ["페이지 맨 위(헤더 위나 아래)나 해당 내용 바로 위에 둔다. 문구 + 필요하면 동작 버튼 하나 + 닫기 버튼."],
    aria: [
      "나중에 나타나면 role=\"status\" 영역 안에 넣어 읽힌다. 처음부터 있는 배너는 일반 내용과 같다.",
      "role=\"banner\"는 사이트 헤더 영역의 이름이라 이 배너에 쓰지 않는다.",
    ],
    keyboard: ["버튼은 Tab으로 닿고, 닫으면 초점을 다음 의미 있는 자리로 옮긴다."],
  },
  sources: [
    { title: "GOV.UK Design System — Notification banner", url: "https://design-system.service.gov.uk/components/notification-banner/" },
    { title: "Atlassian Design System — Banner", url: "https://atlassian.design/components/banner/" },
    { title: "WAI-ARIA 1.2 — status role", url: "https://www.w3.org/TR/wai-aria-1.2/#status" },
  ],
};

export default term;
