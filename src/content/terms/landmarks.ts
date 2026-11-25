import type { Term } from "../schema";

const term: Term = {
  slug: "landmarks",
  nameKo: "랜드마크 영역",
  nameEn: "Landmark regions",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["랜드마크", "랜드마크 영역", "랜드마크 역할", "구역 역할", "landmarks", "landmark", "landmark regions", "landmark roles", "ARIA landmarks", "contentinfo", "complementary", "banner landmark", "banner role"],
  tagline: "머리·메뉴·본문·푸터 같은 큰 구역에 붙이는 역할 표시",
  summary:
    "페이지의 큰 구역(머리·탐색·본문·보조·푸터·검색·폼·이름 붙은 구역)에 역할을 붙여, 배치·간격·색으로 보이던 구조를 보조 기술도 알 수 있게 하는 표시. W3C APG(Landmarks 패턴·Landmark Regions 실천)는 랜드마크를 페이지의 주요 구역을 가리키는 역할 여덟 가지(banner · navigation · main · complementary · contentinfo · search · form · region)라 하고, 브라우저와 보조 기술이 구역 사이를 키보드로 빠르게 옮겨 다니게 돕는다고 한다. <header> · <nav> · <main> · <aside> · <footer> · <search> 같은 HTML 요소가 랜드마크를 만들고, 보이는 내용은 모두 알맞은 랜드마크 안에 두며, 개수가 늘수록 가치가 떨어지므로 대략 일곱 개 이하를 권한다. 같은 역할을 두 번 쓰면 저마다 다른 이름을 붙이되 이름에 역할 낱말을 넣지 않는다('Site Navigation'이 아니라 'Site'). MDN(ARIA landmark role)은 랜드마크가 사용자가 곧장 가고 싶을 만큼 중요한 구역이라 하고, 화면 낭독기 사용자에게는 사실상 '건너뛰기 링크'가 되지만 랜드마크가 다른 방식으로는 드러나지 않으므로 페이지 안 탐색을 대신하지 말라고 한다.",
  usage: [
    "보이는 내용은 모두 랜드마크 안에, banner · main · complementary · contentinfo는 다른 랜드마크 안에 넣지 않는다(APG).",
    "main은 페이지에 하나. <section>·<form>은 이름(aria-labelledby·aria-label)이 있어야 region·form 랜드마크가 된다(APG).",
    "보이는 '본문 바로가기' 같은 페이지 안 탐색도 함께 둔다 — MDN은 랜드마크가 그것을 대신하지 않는다고 하고, APG는 랜드마크가 건너뛰기 링크의 목적지가 될 수 있다고 한다.",
  ],
  confusables: [
    { slug: "header", diff: "헤더는 사이트 맨 위에 보이는 로고·메뉴 구역이다. 랜드마크는 그런 구역에 붙는 역할 표시로, article · aside · main · nav · section 안이 아닌 <header>가 banner 랜드마크가 된다(APG)." },
    { slug: "footer", diff: "푸터는 페이지 맨 아래 정보 구역이다. 그 구역이 contentinfo 랜드마크(저작권·개인정보·접근성 안내 같은 공통 정보)가 되며, APG는 페이지에 하나까지 둘 수 있다고 한다(Each page may have one contentinfo landmark)." },
    { slug: "skip-link", diff: "건너뛰기 링크는 Tab 초점에서 나타나 본문으로 바로 보내는 보이는 링크다. 랜드마크는 그 목적지가 될 수 있는 구역 표시다(APG). MDN은 랜드마크가 다른 방식으로 드러나지 않으므로 페이지 안 탐색을 대신하지 말라고 한다." },
    { slug: "sidebar-layout", diff: "사이드바 레이아웃은 메뉴 띠와 본문을 나란히 두는 배치(어디에 보이나)다. 랜드마크는 그 메뉴 띠를 navigation, 본문을 main으로 표시하는 역할(무엇인가)이다 — 이 사전의 설명." },
    { slug: "pour", diff: "POUR는 접근성 네 원칙 전체이고, 랜드마크 영역은 그 아래 길 찾기·올바른 마크업 요구를 돕는 마크업 하나다." },
  ],
  prompts: {
    ko: "페이지에 랜드마크를 붙여 줘. <body> 바로 아래 <header>(로고 + 사이트 검색 <search>), <nav aria-label=\"주 메뉴\">, <main>, <aside aria-labelledby>(관련 글 제목), <footer>. 보이는 내용은 모두 이 안에 넣고, <nav>가 둘이면 '주 메뉴'·'이 페이지 목차'처럼 이름을 다르게 하되 이름에 '내비게이션' 낱말은 넣지 마. 맨 앞에 '본문 바로가기' 링크도 둬.",
    en: "Add landmarks to the page: directly inside <body> put a <header> (logo + site search in <search>), <nav aria-label=\"Main\">, <main>, <aside aria-labelledby> (related-articles heading) and <footer>. Keep all visible content inside these; if there are two <nav>s give them different names such as 'Main' and 'On this page', without the word 'navigation'. Also add a 'Skip to content' link first.",
    wrong: [
      { text: "본문 바로가기 링크 만들어 줘", slug: "skip-link", why: "건너뛰기 링크 하나만 나온다. 구역마다 역할과 이름을 붙이려면 '랜드마크'라고 말한다." },
      { text: "페이지를 div로 위·옆·가운데·아래로 나눠 줘", why: "보이는 배치만 나오고 구역 역할이 없어, 보조 기술로 구역 사이를 건너뛸 수 없다. header · nav · main · aside · footer 요소를 쓰라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["<header>(banner) · <nav>(navigation) · <main>(main) · <aside>(complementary) · <footer>(contentinfo) · <search>(search) · 이름 있는 <form>(form) · 이름 있는 <section>(region) — APG Landmark Regions. header·footer는 article · aside · main · nav · section 안에 있으면 banner·contentinfo가 아니다."],
    aria: [
      "같은 역할이 둘 이상이면 저마다 다른 이름을, 이름에 역할 낱말은 넣지 않는다 — 'Site Navigation'은 화면 낭독기가 'Site Navigation Navigation'으로 읽으니 'Site'로(APG).",
      "모달 대화 상자 내용을 랜드마크로 감쌀 필요는 없다(APG). role=\"landmark\" 자체는 쓰지 않는다(MDN).",
    ],
    keyboard: ["랜드마크 사이 이동은 페이지가 아니라 브라우저·보조 기술이 맡는다(APG). 이 사전의 체험은 그 목록을 버튼으로 흉내 내 보인다."],
  },
  sources: [
    { title: "WAI-ARIA APG — Landmarks Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/" },
    { title: "WAI-ARIA APG — Landmark Regions", url: "https://www.w3.org/WAI/ARIA/apg/practices/landmark-regions/" },
    { title: "MDN — ARIA: landmark role", url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/landmark_role" },
  ],
};

export default term;
