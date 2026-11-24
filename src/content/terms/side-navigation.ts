import type { Term } from "../schema";

const term: Term = {
  slug: "side-navigation",
  nameKo: "사이드 내비게이션",
  nameEn: "Side navigation",
  category: "components",
  subcategory: "navigation",
  aliases: ["사이드 내비", "사이드 네비게이션", "세로 내비게이션", "왼쪽 내비게이션", "내비게이션 레일", "레일 메뉴", "side navigation", "side nav", "sidenav", "vertical navigation", "left navigation", "navigation rail"],
  tagline: "옆에 세로로 늘어선 구역 링크 목록(묶음·접기 포함)",
  summary:
    "화면 옆에 앱·사이트의 구역 링크를 세로로 늘어놓은 탐색 부품. 링크를 묶음(제목 아래 하위 링크)으로 나누고, 묶음은 눌러서 접고 펼 수 있으며, 지금 페이지를 강조한다. 사이드바 레이아웃이 '옆 칸 + 본문'이라는 자리 배치라면, 사이드 내비게이션은 그 옆 칸에 들어가는 메뉴 부품 자체다. 머티리얼 3의 '내비게이션 레일'은 아이콘과 짧은 이름만 남긴 좁은 모양으로, 이 사전에서는 사이드 내비게이션의 한 종류로 본다.",
  kinds: {
    parent: "사이드 내비게이션",
    children: [
      { name: "펼친 사이드 내비", note: "폭 240px 안팎. 이름이 다 보이고 묶음·하위 링크까지(카본 UI 셸 왼쪽 패널)" },
      { name: "내비게이션 레일", note: "폭 80px 안팎. 아이콘 + 짧은 이름 3~7개, 하위 단계 없음(머티리얼 3)" },
    ],
  },
  usage: [
    "구역이 5개를 넘고 자주 오가는 관리 화면·문서 사이트·설정 화면의 넓은 화면.",
    "하위 단계는 두 단계까지. 묶음 제목은 펼침 버튼, 하위 항목은 링크로.",
    "태블릿 폭에서는 레일로 줄이고, 휴대폰 폭에서는 드로어나 하단 탭바로 바꾼다.",
  ],
  confusables: [
    { slug: "sidebar-layout", diff: "사이드바 레이아웃은 '옆 칸 + 본문'의 페이지 배치(자리)다. 사이드 내비게이션은 그 옆 칸에 들어가는 링크 목록 부품이다 — 사이드바에는 거르기 칸 같은 다른 것도 들어간다." },
    { slug: "drawer", diff: "드로어는 버튼을 눌러야 가장자리에서 나와 본문을 덮는다. 사이드 내비게이션은 본문 옆에 늘 펼쳐져 있다(좁은 화면에서 드로어로 바뀌기도)." },
    { slug: "bottom-tab-bar", diff: "하단 탭바는 휴대폰 아래쪽 3~5개 구역 버튼이다. 같은 구역을 넓은 화면에서는 왼쪽 레일·사이드 내비로 옮긴다(머티리얼 3)." },
    { slug: "table-of-contents", diff: "목차는 '지금 페이지 안'의 제목들로 건너뛰는 링크다. 사이드 내비게이션은 '다른 페이지·구역'으로 이동한다. 문서 사이트는 왼쪽 사이드 내비 + 오른쪽 목차를 함께 둔다." },
    { slug: "tree-view", diff: "트리 뷰는 화살표 키로 펼치고 다니는 role=\"tree\" 위젯이다. 사이드 내비게이션은 링크마다 Tab으로 가는 페이지 이동 메뉴다." },
  ],
  prompts: {
    ko: "관리 화면 왼쪽에 사이드 내비게이션을 만들어 줘. <nav aria-label=\"관리 메뉴\"> 안에 '대시보드'·'주문' 링크와 '설정' 묶음(펼침 버튼 aria-expanded, 하위 링크 '계정'·'알림'·'보안'). 지금 페이지 링크는 aria-current=\"page\"로 굵게+파란 막대, 지금 페이지가 든 묶음은 처음부터 펼쳐 둬. 화살표 키 조작은 만들지 말고 Tab으로 지나가게.",
    en: "Build a side navigation on the left of the admin screen: <nav aria-label=\"Admin\"> with 'Dashboard' and 'Orders' links plus a 'Settings' group (disclosure button with aria-expanded, child links Account, Notifications, Security). Mark the current link with aria-current=\"page\" (bold + blue bar) and expand the group containing it by default. No arrow-key handling — links are reached with Tab.",
    wrong: [
      { text: "왼쪽 메뉴 레이아웃 잡아 줘", slug: "sidebar-layout", why: "옆 칸 + 본문 배치만 잡히고 메뉴 안의 묶음·접기·현재 페이지 표시는 빠지기 쉽다. 메뉴 부품이면 '사이드 내비게이션'." },
      { text: "왼쪽에서 나오는 메뉴 만들어 줘", slug: "drawer", why: "버튼을 눌러야 나오는 드로어가 된다. 늘 펼쳐 둘 거면 사이드 내비게이션." },
    ],
  },
  anatomy: {
    markup: [
      "<nav aria-label> > <ul> > <li>. 하위 묶음은 <button aria-expanded aria-controls> + 하위 <ul>.",
      "레일 모양은 아이콘 + 짧은 이름. 이름을 숨기면 링크의 접근 가능한 이름은 남긴다.",
    ],
    aria: [
      "지금 페이지 링크에 aria-current=\"page\". 접힌 묶음 안에 현재 페이지가 있으면 묶음 버튼도 눈에 띄게.",
      "메뉴(role=\"menu\")나 트리(role=\"tree\") 역할을 붙이지 않는다 — 링크 목록 + 펼침 버튼이다.",
    ],
    keyboard: ["Tab으로 링크와 묶음 버튼을 차례로 지난다. Enter로 링크 이동, Enter·Space로 묶음 접기·펴기."],
  },
  sources: [
    { title: "Carbon Design System — UI shell left panel", url: "https://carbondesignsystem.com/components/UI-shell-left-panel/usage/" },
    { title: "Material Design 3 — Navigation rail", url: "https://m3.material.io/components/navigation-rail/overview" },
    { title: "Nielsen Norman Group — Left-Side Vertical Navigation on Desktop", url: "https://www.nngroup.com/articles/vertical-nav/" },
    { title: "WAI-ARIA APG — Disclosure Pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/" },
  ],
};

export default term;
