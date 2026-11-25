import type { Term } from "../schema";

const term: Term = {
  slug: "back-link",
  nameKo: "뒤로 가기 링크",
  nameEn: "Back link",
  category: "components",
  subcategory: "navigation",
  aliases: ["뒤로 가기 링크", "뒤로 링크", "이전 페이지 링크", "이전 단계 링크", "back link"],
  tagline: "여러 쪽짜리 절차에서 앞 쪽으로 돌아가는 맨 위 링크",
  summary:
    "여러 쪽에 걸친 신청·주문 같은 절차에서 바로 앞 쪽으로 돌아가게 하는, 페이지 맨 위의 '뒤로' 링크. GOV.UK는 '브라우저에 뒤로 버튼이 있지만 그걸 쓰면 망가지는 사이트가 있어, 많은 사람이 서비스에서 진행한 것을 잃을까 봐 그 버튼을 피한다'고, '모든 사람이 뒤로 버튼을 아는 것도 아니다'라고 설명하며 질문 페이지마다 두라고 한다. GOV.UK·NHS 모두 <main> 앞에 두고(본문 바로가기가 이 링크를 건너뛰게), 브레드크럼과 함께 쓰지 말라고 한다.",
  usage: [
    "신청서·주문처럼 여러 쪽짜리 절차의 질문 페이지(GOV.UK·NHS).",
    "건강 정보 같은 내용 페이지에는 두지 않는다(NHS).",
    "글은 기본 '뒤로'. 갈래가 많은 절차면 '[페이지]로 돌아가기'처럼 어디로 가는지 쓴다(GOV.UK).",
    "앞 쪽을 마지막에 본 상태 그대로 보여야 한다. 되도록 스크립트 없이도 동작하게, 안 되면 스크립트가 없을 때 숨긴다(GOV.UK).",
  ],
  confusables: [
    { slug: "breadcrumb", diff: "브레드크럼은 사이트 구조의 위 단계 경로를 보인다. 뒤로 가기 링크는 절차의 바로 앞 쪽 하나로 돌아간다. GOV.UK·NHS는 둘을 함께 쓰지 말라고 한다." },
    { slug: "navigation-bar", diff: "내비게이션 바(상단 앱 바)의 '‹' 뒤로 버튼은 앱 화면 제목 줄의 일부다. 뒤로 가기 링크는 웹 절차 페이지 맨 위, <main> 앞에 따로 놓인 링크 하나다." },
    { slug: "link", diff: "링크는 다른 곳으로 가는 요소 전반이다. 뒤로 가기 링크는 그중 절차의 앞 쪽으로 돌아가는 것으로, 자리(<main> 앞)와 글('뒤로')이 정해져 있다(GOV.UK)." },
  ],
  prompts: {
    ko: "주소 → 배송 → 결제 3쪽 절차의 각 질문 페이지 맨 위에 뒤로 가기 링크를 넣어 줘. <main>보다 앞에 <a href=\"/order/address\">뒤로</a>처럼 앞 쪽 주소로 가는 링크, 앞 쪽은 넣었던 값이 그대로 남은 채 보이게. 브레드크럼은 넣지 마. history.back()이 아니라 실제 주소로 가는 링크로.",
    en: "Add a back link at the top of each question page in a 3-page address → delivery → payment flow: before <main>, a link such as <a href=\"/order/address\">Back</a> to the previous page, which shows the answers as the user left them. No breadcrumbs. Use a real URL, not history.back().",
    wrong: [
      { text: "맨 위에 이동 경로 넣어 줘", slug: "breadcrumb", why: "'홈 › 주문 › 결제' 같은 구조 경로가 나온다. 절차의 앞 쪽 하나로 돌아가는 거면 '뒤로 가기 링크'." },
      { text: "뒤로 버튼 만들어 줘", slug: "button", why: "history.back()을 부르는 <button>이 나올 수 있다. 스크립트 없이 앞 쪽 주소로 가는 <a>면 '뒤로 가기 링크'." },
    ],
  },
  anatomy: {
    markup: [
      "페이지 맨 위, <main> 앞에 <a href=\"앞 쪽 주소\">뒤로</a>(GOV.UK·NHS). NHS는 대개 왼쪽 위에 둔다.",
      "<main> 앞에 두면 '본문 바로가기'가 이 링크를 건너뛴다(GOV.UK·NHS).",
    ],
    aria: [
      "<a>라 링크로 읽힌다. 갈래가 많은 절차면 글에 어디로 가는지 넣는다(GOV.UK).",
      "이 사전의 체험: 앞 쪽으로 돌아가면 그 쪽 제목으로 초점을 옮긴다.",
    ],
    keyboard: ["Tab으로 가서 Enter로 따라간다(링크라 Space로는 따라가지 않는다)."],
  },
  sources: [
    { title: "GOV.UK Design System — Back link", url: "https://design-system.service.gov.uk/components/back-link/" },
    { title: "NHS digital service manual — Back link", url: "https://service-manual.nhs.uk/design-system/components/back-link" },
    { title: "Agriculture Design System (호주) — Direction link: back button", url: "https://design-system.agriculture.gov.au/components/direction-link" },
  ],
};

export default term;
