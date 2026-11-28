import type { Term } from "../schema";

const term: Term = {
  slug: "bottom-tab-bar",
  nameKo: "하단 탭바",
  nameEn: "Bottom tab bar (navigation bar)",
  category: "components",
  subcategory: "navigation",
  aliases: ["탭바", "하단 내비게이션", "하단 메뉴", "바텀 내비게이션", "bottom navigation", "tab bar", "bottom nav", "M3 navigation bar"],
  tagline: "화면 아래 고정된 3~5개의 주요 메뉴",
  summary: "휴대폰 화면 맨 아래에 고정된 주요 메뉴 막대. 3~5개의 큰 구역(홈·검색·내 정보 등) 사이를 한 번에 오가고, 지금 있는 곳이 강조된다.",
  usage: [
    "앱처럼 자주 오가는 최상위 구역이 3~5개일 때. 엄지가 닿는 아래쪽이라 빠르다.",
    "아이콘과 짧은 글자를 함께 둔다(아이콘만이면 뜻이 흐려진다).",
    "구역이 많으면 하단 탭바 + 햄버거·드로어를 함께 쓴다.",
  ],
  confusables: [
    { slug: "fade-through", diff: "페이드 스루(최상위 전환)는 하단 탭으로 목적지를 바꿀 때 밀지 않고 페이드로 바꾸는 전환이다(하단 탭·내비게이션 바는 머티리얼 디자인 2·3의 예, 머티리얼은 이전 화면이 다 사라진 뒤 새 화면). 하단 탭 바는 그 부품이다." },
    { slug: "tabs", diff: "하단 탭바는 앱의 큰 구역 사이를 이동하고, 탭은 한 화면 안의 내용 패널만 바꾼다." },
    { slug: "sticky-header", diff: "하단 탭바는 화면 아래에 고정된 앱 메뉴, 고정 헤더는 위에 고정된 사이트 헤더다." },
    { slug: "hamburger-menu", diff: "하단 탭바는 주요 메뉴가 늘 보이고, 햄버거는 메뉴를 숨겨 두었다가 펼친다." },
    { slug: "floating-action-button", diff: "플로팅 버튼은 이동이 아니라 '새로 만들기' 같은 동작 하나를 하고, 하단 탭바는 앱 구역 사이를 이동한다." },
    { slug: "navigation-bar", diff: "머티리얼 3은 하단 탭바를 'navigation bar'라 불러 이름이 겹친다. iOS의 내비게이션 바는 화면 위 제목·뒤로 가기 줄(상단 앱 바)이다." },
    { slug: "side-navigation", diff: "넓은 화면에서는 같은 구역을 아래 탭 대신 왼쪽 레일·사이드 내비게이션으로 옮긴다." },
    { slug: "serial-position-effect", diff: "계열 위치 효과는 줄의 처음과 끝 항목이 더 잘 기억된다는 원리이고, 하단 탭 바는 그런 줄로 놓인 이동 버튼이다. Laws of UX는 핵심 행동을 내비게이션의 맨 왼쪽·오른쪽에 두라고 쓴다." },
    { slug: "safe-area", diff: "안전 영역은 탭바가 홈 막대·둥근 모서리에 가리지 않게 비워 두는 안쪽 영역(규칙)이고, 하단 탭바는 그 위에 놓이는 탭 줄(부품)이다." },
  ],
  prompts: {
    ko: "휴대폰 폭에서 화면 아래에 하단 탭바를 고정해 줘. '홈·검색·주문·내 정보' 4개, 아이콘 + 글자, 지금 페이지는 파란색과 aria-current=\"page\". <nav aria-label=\"주요 메뉴\"> 안의 링크로 만들고, 아래 안전 영역(env(safe-area-inset-bottom))만큼 여백을 줘.",
    en: "On mobile, fix a bottom tab bar to the bottom of the screen with four items — Home, Search, Orders, Me — each an icon plus a label; mark the current page in blue with aria-current=\"page\". Build it as links inside <nav aria-label=\"Main\">, with bottom padding for env(safe-area-inset-bottom).",
    wrong: [
      { text: "아래에 탭 넣어 줘", slug: "tabs", why: "role=\"tablist\" 탭이 나와 페이지 이동이 아니라 패널 전환처럼 동작한다." },
      { text: "메뉴는 햄버거로", slug: "hamburger-menu", why: "자주 오가는 구역까지 숨겨져 한 번 더 눌러야 한다." },
    ],
  },
  anatomy: {
    markup: ["<nav aria-label> 안의 링크 목록(<a>). 탭 패턴(role=\"tab\")이 아니다 — 페이지를 이동하기 때문이다.", "position: fixed; bottom: 0 + 본문 아래 여백, 아이폰 홈 막대만큼 env(safe-area-inset-bottom)."],
    aria: ["지금 구역의 링크에 aria-current=\"page\".", "아이콘은 aria-hidden, 이름은 보이는 글자로."],
    keyboard: ["일반 링크와 같다: Tab으로 이동, Enter로 이동."],
  },
  sources: [
    { title: "Material Design 3 — Navigation bar", url: "https://m3.material.io/components/navigation-bar/overview" },
    { title: "Apple HIG — Tab bars", url: "https://developer.apple.com/design/human-interface-guidelines/tab-bars" },
    { title: "Nielsen Norman Group — Basic Patterns for Mobile Navigation", url: "https://www.nngroup.com/articles/mobile-navigation-patterns/" },
  ],
};

export default term;
