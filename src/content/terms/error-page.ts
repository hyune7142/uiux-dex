import type { Term } from "../schema";

const term: Term = {
  slug: "error-page",
  nameKo: "오류 페이지",
  nameEn: "Error page (Page not found / 404)",
  category: "layout-patterns",
  subcategory: "screen-type",
  aliases: ["404 페이지", "404", "페이지를 찾을 수 없음", "없는 페이지", "에러 페이지", "500 페이지", "서비스 문제 페이지", "점검 중 페이지", "error page", "404 page", "page not found", "not found page", "service unavailable page"],
  tagline: "찾는 페이지가 없거나 서비스가 멈췄을 때 보이는 화면",
  summary:
    "찾는 페이지가 없을 때(404) 그 자리를 대신하는 페이지. 미국 정부 디자인 시스템(USWDS)의 404 템플릿은 '요청한 페이지가 없다'고 알리고 다음에 할 일을 알려 주는 페이지로, 오류 설명(제목) → 원인 → 고치는 방법 → 행동(버튼·링크) → 그 밖의 도움 창구 → 작은 글씨의 오류 코드 여섯 부분으로 짜고, 쉬운 말로 짧게, 장난스러운 문구를 피하고, 사과하며 사용자를 탓하지 말고, 사이트와 같은 모양에 주 메뉴를 그대로 두라고 한다. GOV.UK 디자인 시스템도 제목을 'Page not found'로, 사용자를 탓하지 않는 짧은 글로 쓰고, '404'·'bad request' 같은 기술 용어, 'oops' 같은 가벼운 말, 경고용 빨간 글씨를 쓰지 말라고 한다. 오류 코드를 두고 두 곳의 말이 다르다 — USWDS는 작게 두라 하고, GOV.UK는 기술 용어로 쓰지 말라고 한다.",
  kinds: {
    parent: "오류 페이지",
    children: [
      { name: "페이지 없음(404)", note: "요청한 페이지가 없을 때. USWDS·GOV.UK 모두 다룬다." },
      { name: "서비스 문제", note: "예상하지 못한 문제가 생겼을 때. 제목 'Sorry, there is a problem with the service', 입력한 내용을 한동안 저장해 둔다(GOV.UK)." },
      { name: "서비스 쓸 수 없음(점검·종료)", note: "일부러 닫았을 때. 다시 쓸 수 있는 날짜·시각이나 아주 닫았다면 할 일을 적는다(GOV.UK)." },
    ],
  },
  usage: [
    "잘못된 링크를 따라왔거나, 페이지가 지워졌거나, 주소를 잘못 쳤을 때(USWDS). 주소를 쳤다면 맞는지, 붙여 넣었다면 전체를 복사했는지 확인하라고 적는다(GOV.UK 예문).",
    "막다른 길로 두지 않는다: 홈·연락처·검색으로 가는 길을 준다(USWDS). 머리줄에 검색창이 이미 있으면 검색창을 또 넣지 않는다.",
    "입력 칸 오류나 제출 오류에는 쓰지 않는다 — 그건 칸 곁 오류 문구나 알럿으로(USWDS).",
  ],
  confusables: [
    { slug: "empty-state", diff: "빈 상태는 화면은 제대로 열렸는데 보여 줄 내용이 0개인 경우다. 오류 페이지는 화면 자체가 없거나(404) 서비스가 멈춰 열 수 없는 경우다." },
    { slug: "inline-error", diff: "인라인 오류는 입력 칸 곁에 붙는 문구다. USWDS는 폼 검사 오류에 404 템플릿을 쓰지 말고 칸 오류·알럿을 쓰라고 한다." },
  ],
  prompts: {
    ko: "404 페이지를 만들어 줘. 사이트 헤더와 주 메뉴는 그대로 두고, 제목 '페이지를 찾을 수 없어요', 설명 '주소를 직접 입력했다면 맞는지 확인해 주세요. 붙여 넣었다면 주소 전체를 복사했는지 확인해 주세요.', '홈으로' 버튼과 '문의하기' 링크. 빨간 글씨·'앗!' 같은 장난스러운 문구는 쓰지 말고, 페이지 제목(<title>)은 '페이지를 찾을 수 없음 – 서비스 이름'.",
    en: "Build a 404 page. Keep the site header and main navigation, then the heading 'Page not found', the text 'If you typed the web address, check it is correct. If you pasted the web address, check you copied the entire address.', a 'Go to homepage' button and a 'Contact us' link. No red text or jokey words like 'Oops', and set the <title> to 'Page not found – service name'.",
    wrong: [
      { text: "결과가 없으면 404 화면 보여 줘", slug: "empty-state", why: "검색·목록 결과 0개는 빈 상태로 안내한다. 404는 페이지 자체가 없을 때다." },
      { text: "귀엽게 '앗! 길을 잃으셨네요 😅'로 써 줘", why: "USWDS·GOV.UK 모두 장난스러운 문구를 피하라고 한다. 사과하고 다음 할 일을 알려 주는 문구로 요청한다." },
    ],
  },
  anatomy: {
    markup: [
      "평소 페이지와 같은 <header>·주 메뉴·<footer> 안의 <main>에 <h1>(무엇이 잘못됐는지) + 설명 <p> + 행동 링크.",
      "<title>은 '페이지를 찾을 수 없음'처럼 고유하게 — 화면 낭독기가 페이지를 열 때 가장 먼저 읽는 경우가 많다(USWDS, WCAG 2.4.2).",
      "서버는 이 페이지를 실제 404 상태 코드로 돌려준다(이 사전의 설명 — 두 출처는 상태 코드를 다루지 않는다).",
    ],
    aria: ["이 사전의 설명: 무엇이 잘못됐는지를 <h1>으로 두고, GOV.UK 말대로 빨간 글씨 같은 색으로 경고하지 않는다."],
    keyboard: ["조작할 것은 링크·버튼뿐이다. Tab이 주 메뉴 → 본문 링크 순서로 지나간다."],
  },
  sources: [
    { title: "U.S. Web Design System — 404 page (template)", url: "https://designsystem.digital.gov/templates/404-page/" },
    { title: "GOV.UK Design System — Page not found pages", url: "https://design-system.service.gov.uk/patterns/page-not-found-pages/" },
    { title: "GOV.UK Design System — There is a problem with the service pages", url: "https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/" },
    { title: "GOV.UK Design System — Service unavailable pages", url: "https://design-system.service.gov.uk/patterns/service-unavailable-pages/" },
  ],
};

export default term;
