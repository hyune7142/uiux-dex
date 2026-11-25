import type { Term } from "../schema";

const term: Term = {
  slug: "breadcrumb",
  nameKo: "브레드크럼",
  nameEn: "Breadcrumb",
  category: "components",
  subcategory: "navigation",
  aliases: ["브레드크럼", "브레드 크럼", "빵부스러기", "breadcrumb", "breadcrumbs", "경로 표시", "현재 위치 경로", "위치 표시줄", "홈 > 카테고리 > 상품", "path control"],
  tagline: "'홈 › 가전 › 주방가전'처럼 지금 위치까지의 경로",
  summary:
    "사이트 구조에서 지금 페이지가 어디에 있는지를 '홈 › 가전 › 주방가전 › 전기포트'처럼 상위 단계부터 한 줄로 보여 주고, 앞 단계를 눌러 바로 올라가게 하는 보조 탐색. 마지막 항목은 지금 페이지다. 헨젤과 그레텔이 뿌린 빵부스러기에서 온 이름이다.",
  usage: [
    "쇼핑몰 상품·문서 사이트처럼 단계가 3단 이상인 구조에서, 검색으로 깊은 페이지에 바로 들어온 사람에게 위치를 알릴 때.",
    "주 메뉴를 대신하지 않는다 — 헤더 메뉴 아래 보조로 둔다. 단계가 없는 평평한 사이트에는 필요 없다.",
    "방문 기록(지나온 순서)이 아니라 구조상 위치를 보여 준다. '뒤로'를 대신하지 않는다.",
  ],
  confusables: [
    { slug: "tabs", diff: "탭은 같은 높이의 내용 패널을 옆으로 바꿔 보고, 브레드크럼은 위 단계로 거슬러 올라가는 경로다." },
    { slug: "pagination", diff: "페이지네이션은 한 목록의 쪽(1·2·3)을 옆으로 넘기고, 브레드크럼은 사이트 구조의 위 단계로 올라간다." },
    { slug: "link", diff: "링크는 다른 주소로 가는 요소 하나다. 브레드크럼은 지금 위치까지의 경로를 링크 여러 개로 나란히 보여 준다." },
    { slug: "step-indicator", diff: "단계 표시기는 절차의 앞뒤 순서(정보 → 배송 → 결제)를 보여 준다. 브레드크럼은 사이트 구조의 위 단계 경로다." },
    { slug: "back-link", diff: "뒤로 가기 링크는 여러 쪽짜리 절차의 바로 앞 쪽 하나로 돌아간다. 브레드크럼은 사이트 구조의 위 단계 경로다. GOV.UK·NHS는 둘을 함께 쓰지 말라고 한다." },
    { slug: "page-header", diff: "페이지 머리는 제목·동작 버튼·검색과 함께 브레드크럼을 맨 위에 둘 수 있는 영역이다(애틀래시안). 브레드크럼은 그 안의 경로 줄이다." },
  ],
  prompts: {
    ko: "상품 상세 페이지 제목 위에 브레드크럼을 넣어 줘. '홈 › 가전 › 주방가전 › 전기포트' 순서로, <nav aria-label=\"이동 경로\"> 안의 <ol>에 링크를 두고, 마지막 '전기포트'는 aria-current=\"page\". 구분 기호 ›는 CSS로 그려 화면 낭독기가 읽지 않게 해 줘.",
    en: "Add a breadcrumb above the product title: 'Home › Appliances › Kitchen › Electric kettle' as links in an <ol> inside <nav aria-label=\"Breadcrumb\">, with aria-current=\"page\" on the last item. Draw the › separators with CSS so screen readers don't read them.",
    wrong: [
      { text: "상단에 카테고리 탭 만들어 줘", slug: "tabs", why: "옆으로 바꿔 보는 탭이 나와 지금 몇 단계 아래에 있는지 보이지 않는다." },
      { text: "'홈 > 가전 > 상품' 글자를 넣어 줘", why: "누를 수 없는 글자만 나오거나 '>'를 화면 낭독기가 '보다 큼'으로 읽는다. 링크 목록 + aria-current로 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<nav aria-label=\"이동 경로\"> > <ol> > <li> > <a>. 순서가 뜻이므로 순서 목록(<ol>)을 쓴다.",
      "구분 기호(› /)는 CSS ::before나 aria-hidden 아이콘으로 — 글자로 넣지 않는다.",
    ],
    aria: [
      "지금 페이지 항목에 aria-current=\"page\" — 화면 낭독기가 '현재 페이지'라고 알린다.",
      "nav 이름(aria-label)으로 주 메뉴와 구분한다.",
    ],
    keyboard: ["특별한 키 조작은 없다. Tab으로 링크를 차례로 지나고 Enter로 이동한다."],
  },
  sources: [
    { title: "WAI-ARIA APG — Breadcrumb Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/" },
    { title: "Nielsen Norman Group — Breadcrumbs: 11 Design Guidelines for Desktop and Mobile", url: "https://www.nngroup.com/articles/breadcrumbs/" },
    { title: "GOV.UK Design System — Breadcrumbs", url: "https://design-system.service.gov.uk/components/breadcrumbs/" },
    { title: "MDN — aria-current", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current" },
  ],
};

export default term;
