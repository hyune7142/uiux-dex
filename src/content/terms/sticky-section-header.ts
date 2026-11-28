import type { Term } from "../schema";

const term: Term = {
  slug: "sticky-section-header",
  nameKo: "목록 구역 고정 머리",
  nameEn: "Sticky section header",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["구역 머리 고정", "고정 구역 제목", "목록 머리 고정", "ㄱㄴㄷ 머리", "sticky section header", "sticky list header", "pinned section header", "pinnedViews", "section header"],
  tagline: "묶음 목록을 내리는 동안 그 묶음 제목이 위에 붙어 있기",
  summary:
    "묶음으로 나뉜 긴 목록에서, 지금 보고 있는 묶음의 제목(ㄱ·ㄴ·ㄷ, 날짜 등)이 목록 위에 붙어 있다가 다음 묶음 제목이 오면 밀려나는 배치. 안드로이드 컴포즈: '스티키 헤더' 패턴은 묶인 데이터 목록을 보여 줄 때 도움이 된다(연락처 첫 글자 예). 카본 Contained list: 목록 머리 영역은 고정되어 아래 줄들이 그 밑으로 스크롤될 수 있다. MDN: 고정 위치의 흔한 쓰임은 가나다순 목록의 제목이다.",
  usage: [
    "연락처·지역 목록처럼 첫 글자로 묶인 목록, 날짜별 거래 내역·알림.",
    "웹에서는 묶음 제목에 position: sticky; top: 0 — 묶음 하나가 그 제목의 범위가 되어 다음 묶음 제목이 오면 밀려난다(MDN 예).",
    "SwiftUI는 LazyVStack(pinnedViews: .sectionHeaders), 컴포즈는 stickyHeader().",
  ],
  confusables: [
    { slug: "sticky-header", diff: "고정 헤더는 페이지 맨 위 머리줄(로고·메뉴)이 붙어 있는 것이고, 목록 구역 고정 머리는 목록 안 묶음 제목이 그 묶음 동안만 붙어 있는 것이다. 컴포즈의 stickyHeader는 이쪽이다." },
    { slug: "list", diff: "목록은 줄을 늘어놓는 부품이고, 목록 구역 고정 머리는 묶음으로 나뉜 목록의 묶음 제목을 붙여 두는 배치다." },
  ],
  prompts: {
    ko: "연락처 목록을 첫 글자(ㄱ·ㄴ·ㄷ)로 묶고 묶음 제목을 목록 구역 고정 머리로 만들어 줘: 묶음마다 <section> 안 <h2>에 position: sticky; top: 0, 배경색을 칠해 아래 줄이 비치지 않게.",
    en: "Group the contact list by initial and make each group title a sticky section header: an <h2> inside each <section> with position: sticky; top: 0 and a solid background so rows don't show through.",
    wrong: [
      { text: "스티키 헤더 넣어 줘", slug: "sticky-header", why: "페이지 맨 위 머리줄이 고정된다. 목록 안 묶음 제목을 붙이려면 '목록 구역 고정 머리(sticky section header)'." },
    ],
  },
  anatomy: {
    markup: ["묶음마다 <section> > <h2 class=\"sticky top-0\"> + <ul>. 제목은 sticky인 요소의 부모(묶음) 범위 안에서만 붙어 있다(이 사전의 설명)."],
    aria: ["제목은 진짜 제목 요소(h2 등)로 두어 화면 낭독기가 묶음 사이를 건너뛰게 한다(이 사전의 설명)."],
    keyboard: ["Tab으로 줄을 옮길 때 초점 간 줄이 붙어 있는 제목 밑에 가려지지 않게 scroll-margin-top을 준다(이 사전의 설명)."],
  },
  sources: [
    { title: "Android Developers — Lists and grids (Sticky headers)", url: "https://developer.android.com/develop/ui/compose/lists" },
    { title: "Carbon Design System — Contained list (usage)", url: "https://carbondesignsystem.com/components/contained-list/usage/" },
    { title: "MDN — position (sticky)", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position" },
    { title: "Apple Developer — PinnedScrollableViews.sectionHeaders", url: "https://developer.apple.com/documentation/swiftui/pinnedscrollableviews/sectionheaders" },
  ],
};

export default term;
