import type { Term } from "../schema";

const term: Term = {
  slug: "navigation-bar",
  nameKo: "내비게이션 바",
  nameEn: "Navigation bar (top app bar)",
  category: "components",
  subcategory: "navigation",
  aliases: ["상단 앱 바", "앱 바", "앱바", "탑 앱 바", "네비게이션 바", "화면 상단 바", "뒤로 가기 바", "navigation bar", "top app bar", "app bar", "UINavigationBar"],
  tagline: "앱 화면마다 위에 붙는 제목·뒤로 가기·동작 줄",
  summary:
    "앱의 화면 하나하나 맨 위에 붙어 '이 화면의 제목', 왼쪽 '뒤로 가기', 오른쪽 이 화면에서 쓸 동작 아이콘(검색·편집·더보기)을 담는 줄. 애플 HIG는 '내비게이션 바', 머티리얼 3은 '상단 앱 바(top app bar)'라고 부른다. 헤더와 비슷해 보이지만 헤더는 웹사이트 모든 페이지에 똑같이 붙는 로고·주 메뉴 띠이고, 내비게이션 바는 화면마다 내용이 바뀌며 '지금 어디 있고 어떻게 돌아가는지'를 알려 준다. 머티리얼 3에서 그냥 'navigation bar'는 화면 아래 탭 줄(하단 탭바)을 뜻하니 AI에게는 '상단 앱 바'라고 말하는 편이 정확하다.",
  usage: [
    "앱의 상세·설정처럼 한 단계 들어간 화면: 왼쪽 '‹ 뒤로', 가운데 화면 제목, 오른쪽 동작 1~2개.",
    "동작 아이콘은 2~3개까지. 더 많으면 더보기(⋮) 메뉴로 모은다.",
    "목록 화면에서는 큰 제목으로 시작해 스크롤하면 작은 제목으로 접히는 모양(큰 제목·작은 제목)을 쓰기도 한다.",
  ],
  confusables: [
    { slug: "header", diff: "헤더는 웹사이트 모든 페이지에 똑같이 붙는 로고·주 메뉴 띠다. 내비게이션 바는 앱 화면마다 제목·뒤로 가기·동작이 바뀌는 줄이다." },
    { slug: "bottom-tab-bar", diff: "하단 탭바는 화면 아래에서 앱의 주요 구역(홈·검색·내 정보)을 오간다. 머티리얼 3은 이것을 'navigation bar'라 불러 이름이 겹친다. 위쪽 제목 줄은 '상단 앱 바'." },
    { slug: "toolbar", diff: "툴바는 지금 편집하는 내용에 쓸 도구 묶음이다. 내비게이션 바는 화면 제목과 뒤로 가기가 중심이고 동작은 몇 개만 곁들인다." },
    { slug: "back-link", diff: "뒤로 가기 링크는 웹 절차 페이지 맨 위, <main> 앞에 따로 놓인 링크 하나다(GOV.UK). 내비게이션 바의 뒤로 버튼은 앱 화면 제목 줄의 일부다." },
    { slug: "page-header", diff: "페이지 머리는 웹 페이지 맨 위의 제목·브레드크럼·동작 영역이다(애틀래시안). 앱 화면의 제목 줄인 내비게이션 바와 하는 일이 비슷하다 — 이 사전의 설명." },
  ],
  prompts: {
    ko: "앱 상세 화면 맨 위에 상단 앱 바(내비게이션 바)를 만들어 줘. 왼쪽 '뒤로' 아이콘 버튼(aria-label=\"뒤로\"), 가운데 화면 제목 <h1>, 오른쪽 '공유'·'더보기' 아이콘 버튼 두 개. 높이 56px, 스크롤해도 위에 붙어 있게 하고, 제목이 길면 말줄임으로 잘라 줘.",
    en: "Add a top app bar (navigation bar) to the detail screen: a 'Back' icon button on the left (aria-label=\"Back\"), the screen title as <h1> in the middle, and 'Share' and 'More' icon buttons on the right. 56px tall, stays pinned on scroll, long titles truncate with an ellipsis.",
    wrong: [
      { text: "상세 화면에 헤더 만들어 줘", slug: "header", why: "로고·주 메뉴가 있는 웹사이트 공통 헤더가 나와 화면마다 바뀌는 제목·뒤로 가기가 빠진다. 앱 화면 위 줄이면 '상단 앱 바'." },
      { text: "내비게이션 바 넣어 줘(머티리얼)", slug: "bottom-tab-bar", why: "머티리얼 3에서는 하단 탭 줄이 나온다. 위쪽 제목 줄이면 'top app bar'라고 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<header> 안에 뒤로 가기 버튼(또는 링크) · 화면 제목 · 동작 버튼 묶음. 화면이 곧 페이지라면 제목은 <h1>.",
      "아이콘만 있는 버튼은 aria-label로 이름을 준다(뒤로·공유·더보기).",
    ],
    aria: ["앱 화면 안의 <header>는 <main> 밖이면 banner 랜드마크가 된다. 화면마다 한 개만.", "뒤로 가기 버튼 이름은 '뒤로' 또는 '목록으로'처럼 어디로 가는지 말한다."],
    keyboard: ["Tab 순서는 뒤로 가기 → 동작 버튼. 제목은 초점을 받지 않는다.", "Enter·Space로 버튼을 누른다. 더보기는 메뉴 버튼 규칙(↑/↓·Esc)을 따른다."],
  },
  sources: [
    { title: "Apple HIG — Navigation bars", url: "https://developer.apple.com/design/human-interface-guidelines/navigation-bars" },
    { title: "Material Design 3 — App bars", url: "https://m3.material.io/components/app-bars/overview" },
    { title: "Material Design 3 — Navigation bar", url: "https://m3.material.io/components/navigation-bar/overview" },
  ],
};

export default term;
