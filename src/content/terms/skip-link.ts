import type { Term } from "../schema";

const term: Term = {
  slug: "skip-link",
  nameKo: "건너뛰기 링크",
  nameEn: "Skip link",
  category: "components",
  subcategory: "navigation",
  aliases: ["본문 바로가기", "본문으로 건너뛰기", "메뉴 건너뛰기", "스킵 링크", "스킵 내비게이션", "skip link", "skip to content", "skip to main content", "skip navigation", "skip nav"],
  tagline: "Tab 첫 번째에 나타나 메뉴를 건너 본문으로 보내는 링크",
  summary:
    "페이지에서 Tab을 처음 누르면 맨 위에 나타나는 '본문 바로가기' 링크. 누르면 헤더·메뉴 수십 개를 건너 본문(<main>)으로 바로 간다. 키보드·스위치로 쓰는 사람이 페이지마다 같은 메뉴를 수십 번 Tab으로 지나지 않게 하려는 것으로, WCAG 2.4.1(반복 블록 건너뛰기)을 채우는 대표 방법이다. GOV.UK는 <body> 바로 다음(쿠키 배너가 있으면 그 다음)에 두고 키보드 초점이 올 때만 보이게 하며, <nav>로 감싸거나 헤더 안으로 옮기지 말라고 한다.",
  usage: [
    "헤더·메뉴가 있는 모든 페이지의 맨 첫 Tab 자리.",
    "평소엔 숨겨 두되 display:none이 아니라 화면 밖으로 빼서, 초점이 오면 보이게 한다.",
    "링크 대상(<main id=\"main\">)에 tabindex=\"-1\"을 줘 초점이 확실히 본문으로 옮겨지게 한다.",
  ],
  confusables: [
    { slug: "link", diff: "링크는 모든 이동 요소다. 건너뛰기 링크는 페이지 맨 앞에 숨어 있다가 Tab 초점에서만 나타나 같은 페이지의 본문으로 보내는 특별한 링크다." },
    { slug: "header", diff: "헤더는 로고·메뉴 띠다. 건너뛰기 링크는 그 헤더를 건너뛰려고 헤더보다 앞에 두는 링크다." },
    { slug: "back-to-top", diff: "맨 위로 버튼은 다 읽은 뒤 위로 돌아가는 버튼이다. 건너뛰기 링크는 시작할 때 메뉴를 건너 본문으로 내려간다." },
    { slug: "landmarks", diff: "랜드마크는 구역(머리·메뉴·본문)에 붙는 역할 표시로, 보조 기술로 오갈 수 있지만 다른 방식으로는 드러나지 않는다(MDN). 건너뛰기 링크는 보이는 링크이고, 그 목적지로 랜드마크를 쓸 수 있다(APG)." },
    { slug: "focus-visible", diff: "초점 표시는 지금 초점이 어디 있는지 보이게 하는 기준(WCAG 2.4.7)이다. 초점을 받을 때 나타나는 건너뛰기 링크도 그때 보여야 쓸 수 있다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "모든 페이지 <body> 맨 앞에 '본문 바로가기' 건너뛰기 링크를 넣어 줘. <a href=\"#main\" class=\"skip-link\">, 평소엔 화면 밖에 두고 :focus일 때 왼쪽 위에 파란 버튼처럼 보이게. <main id=\"main\" tabindex=\"-1\">로 초점이 옮겨지게 하고, <nav>나 헤더 안에 넣지는 마.",
    en: "Add a 'Skip to main content' link as the first thing in <body> on every page: <a href=\"#main\" class=\"skip-link\">, positioned off-screen until :focus, then shown top-left like a blue button. Use <main id=\"main\" tabindex=\"-1\"> so focus lands there, and don't put it inside <nav> or the header.",
    wrong: [
      { text: "맨 위에 본문으로 가는 버튼 달아 줘", slug: "back-to-top", why: "늘 보이는 '맨 위로' 같은 버튼이 나오거나, 스크롤만 하고 초점은 그대로인 버튼이 된다. Tab 첫 자리의 숨은 링크면 '건너뛰기 링크(skip link)'." },
      { text: "숨겨진 링크 하나 넣어 줘", why: "display:none으로 숨겨 Tab으로도 닿지 않는 링크가 나올 수 있다. '초점을 받으면 보이는' 건너뛰기 링크라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<body> 첫 요소로 <a href=\"#main\">본문 바로가기</a>. 대상은 <main id=\"main\" tabindex=\"-1\">.",
      "숨김은 position:absolute + 화면 밖(또는 clip), :focus에서 원래 자리로. display:none·visibility:hidden 금지.",
    ],
    aria: ["링크라 역할을 따로 붙이지 않는다. 글이 곧 이름: '본문 바로가기'.", "랜드마크(<main>, <nav>)도 함께 두면 화면 낭독기 사용자는 랜드마크로도 건너뛴다."],
    keyboard: ["페이지를 열고 Tab 한 번 → 링크가 보임, Enter → 본문으로 초점. 다음 Tab은 본문 첫 요소부터."],
  },
  sources: [
    { title: "WCAG 2.2 — Understanding 2.4.1 Bypass Blocks", url: "https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html" },
    { title: "GOV.UK Design System — Skip link", url: "https://design-system.service.gov.uk/components/skip-link/" },
    { title: "WebAIM — \"Skip Navigation\" Links", url: "https://webaim.org/techniques/skipnav/" },
  ],
};

export default term;
