import type { Term } from "../schema";

const term: Term = {
  slug: "page-header",
  nameKo: "페이지 머리",
  nameEn: "Page header",
  category: "layout-patterns",
  subcategory: "section",
  aliases: ["페이지 헤더", "페이지 머리", "페이지 제목 영역", "제목 영역", "타이틀 영역", "page header", "pageheader", "page title area", "page heading"],
  tagline: "그 페이지의 제목·경로·동작을 본문 위에 모은 영역",
  summary:
    "페이지 맨 위에서 그 페이지의 제목을 중심으로 브레드크럼·동작 버튼·검색·거르기를 모아 두는 영역. 애틀래시안 디자인 시스템(Page header)은 페이지 머리가 페이지의 위쪽을 정하고 제목을 담으며, 브레드크럼·버튼·검색·거르기를 함께 둘 수 있다고 한다. 사람들이 이 페이지가 무엇을 위한 곳이고 나머지에 무엇이 있을지 알게 돕고, 전체 페이지 맨 위에 일관된 경험을 만든다고 하며, 한 페이지에 여러 개를 두지 말고, 팝업·대화 상자·드로어 같은 작은 그릇의 맨 위에 쓰지 말라고 한다. 제목은 짧게, 잘림은 될 수 있는 대로 피하라고도 한다. 프라이머(GitHub Primer, PageHeader)는 페이지 머리가 UI의 최상위 제목을 정하고, 지금 페이지의 맥락과 탐색을 주는 요소를 배치하며, 화면 폭과 맥락에 따라 요소를 다시 배치해 보인다고 한다 — 기본값으로 상위 링크(ParentLink)·맥락 영역은 좁은 화면에서만, 제목 앞뒤 동작은 넓은 화면에서만 보인다.",
  usage: [
    "한 페이지에 하나, 전체 페이지의 맨 위에. 팝업·대화 상자·드로어 안에는 쓰지 않는다(애틀래시안).",
    "제목은 짧게, 잘리지 않게. 동작 영역에는 그 페이지와 내용을 바꾸는 버튼이 들어간다(애틀래시안).",
    "좁은 화면에서는 브레드크럼 대신 상위 링크 하나를 보이는 식으로 다시 배치한다(프라이머 기본값).",
  ],
  confusables: [
    { slug: "header", diff: "헤더는 모든 페이지에 똑같이 붙는 사이트 머리줄(로고·주 메뉴)이다. 페이지 머리는 페이지마다 달라지는 그 페이지의 제목·경로·동작 영역이다 — 이 사전의 설명." },
    { slug: "breadcrumb", diff: "브레드크럼은 지금 위치까지의 경로 링크 줄이다. 페이지 머리는 그 브레드크럼을 제목 위에 함께 둘 수 있는 더 큰 영역이다(애틀래시안)." },
    { slug: "navigation-bar", diff: "내비게이션 바(상단 앱 바)는 앱 화면마다 제목·뒤로 가기·동작을 담는 줄이다. 페이지 머리는 웹 페이지 맨 위의 제목·경로·동작 영역으로 하는 일이 비슷하고, 프라이머 PageHeader도 좁은 화면에서 상위로 가는 링크를 보인다 — 둘의 구분은 이 사전의 설명." },
  ],
  prompts: {
    ko: "프로젝트 화면에 페이지 머리를 만들어 줘. 본문 맨 위에 브레드크럼(프로젝트 › 디자인 시스템), 그 아래 왼쪽에 페이지 제목 <h1> '디자인 시스템 팀 소개', 같은 줄 끝에 '편집'·'공유' 버튼, 다음 줄에 이 페이지 안 검색칸. 제목은 말줄임으로 자르지 말고 줄바꿈. 좁은 화면에서는 브레드크럼 대신 '← 디자인 시스템' 링크 하나. 사이트 공통 헤더와는 따로 두고, 대화 상자 안에는 쓰지 마.",
    en: "Add a page header to the project screen: breadcrumbs (Projects › Design system) at the top of the content, then the page title as <h1> 'Meet the design system team' on the left with 'Edit' and 'Share' buttons at the end of the same row, and a search field for this page on the next row. Wrap long titles instead of truncating them. On narrow screens show a single '← Design system' link instead of the breadcrumbs. Keep it separate from the site header and don't use it inside dialogs.",
    wrong: [
      { text: "헤더 만들어 줘", slug: "header", why: "모든 페이지에 같은 사이트 머리줄(로고·주 메뉴)이 나온다. 그 페이지의 제목·동작 영역은 '페이지 머리'라고 말한다." },
      { text: "브레드크럼 넣어 줘", slug: "breadcrumb", why: "경로 줄만 나오고 제목·동작 버튼·검색이 빠진다." },
    ],
  },
  anatomy: {
    markup: ["본문 맨 위 영역: 브레드크럼 <nav aria-label> → 제목(페이지에서는 <h1>) + 동작 버튼(끝 정렬) → 선택: 검색·거르기 줄(애틀래시안 구성)."],
    aria: [
      "프라이머 예제는 PageHeader에 role=\"banner\"와 aria-label을 붙인다. 하지만 APG는 \"Each page may have one banner landmark\"(페이지에 banner는 하나까지)이고 \"should be a top-level landmark\"(다른 랜드마크 안에 두지 않음)라고 한다 — 사이트 헤더가 이미 banner라면 본문(main) 안의 페이지 머리까지 banner로 만들지 않는다(이 사전의 설명).",
      "애틀래시안은 제목 요소에 초점을 옮길 수 있게(innerRef) 해 둔다. 이 사전의 체험: 동작을 누르면 결과를 role=\"status\"로 알린다.",
    ],
    keyboard: ["Tab으로 브레드크럼(또는 상위 링크) → 동작 버튼 → 검색칸 순서."],
  },
  sources: [
    { title: "Atlassian Design System — Page header (Usage)", url: "https://atlassian.design/components/page-header/usage" },
    { title: "Primer (GitHub) — PageHeader", url: "https://primer.style/product/components/page-header/" },
  ],
};

export default term;
