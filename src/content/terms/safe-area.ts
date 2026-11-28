import type { Term } from "../schema";

const term: Term = {
  slug: "safe-area",
  nameKo: "안전 영역",
  nameEn: "Safe area",
  category: "layout-patterns",
  subcategory: "layout-foundation",
  aliases: ["세이프 에어리어", "노치 피하기", "안전 여백", "safe area", "safe-area-inset", "safe area inset", "env(safe-area-inset-bottom)", "window insets", "display cutout", "viewport-fit"],
  tagline: "노치·상태 표시줄·홈 막대에 가리지 않는 화면 안쪽",
  summary:
    "화면 가장자리의 하드웨어(노치·둥근 모서리)나 시스템 막대에 가리지 않는 안쪽 영역. 애플 HIG: 창 안에서 하드웨어 기능이나 툴바·탭 바·상태 표시줄 같은 다른 뷰에 가장자리가 덮이지 않는 영역. 웹에서는 CSS env(safe-area-inset-*) 값으로 읽는다 — MDN: 사각형이 아닌 화면 모양에 잘릴 걱정 없이 내용을 둘 수 있는 위·오른쪽·아래·왼쪽 안쪽 거리. 안드로이드는 같은 일을 'window insets'·'display cutouts'라고 부른다.",
  table: {
    head: ["어디서", "이름·값"],
    rows: [
      ["애플 (HIG)", "safe area — 시스템 UI와 다이내믹 아일랜드가 내용을 가리지 않게"],
      ["웹 (MDN)", "env(safe-area-inset-top · right · bottom · left), 사각형 화면이면 0"],
      ["웹 (MDN)", "viewport-fit=cover — 화면 전체를 채우고 노치는 안전 영역 값으로 피한다"],
      ["안드로이드", "window insets, display cutout insets(가장자리까지 그리기 문서)"],
    ],
  },
  usage: [
    "아래에 붙는 탭바·주 버튼·바텀시트가 홈 막대에 겹치지 않게 아래 여백에 env(safe-area-inset-bottom)을 더한다.",
    "배경은 가장자리까지 칠하고, 글·버튼만 안전 영역 안에 둔다(이 사전의 설명).",
    "MDN: 값이 없을 때를 위해 env()의 두 번째 인자로 대체 값을 줄 수 있다 — env(safe-area-inset-right, 1em).",
  ],
  confusables: [
    { slug: "bottom-tab-bar", diff: "하단 탭바는 화면 맨 아래 탭 줄(부품)이고, 안전 영역은 그 줄이 홈 막대·둥근 모서리에 가리지 않게 비워 두는 안쪽 영역(규칙)이다." },
    { slug: "sticky-header", diff: "고정 헤더는 스크롤해도 위에 붙어 있는 띠이고, 안전 영역은 그 띠의 글이 노치·상태 표시줄에 가리지 않게 띄우는 거리다." },
    { slug: "full-bleed", diff: "풀블리드는 일부를 화면 양끝까지 넓히는 배치이고, 안전 영역은 그렇게 넓혀도 글·버튼은 들어와 있어야 하는 안쪽 경계다." },
  ],
  prompts: {
    ko: "모바일 웹 하단 탭바에 안전 영역을 적용해 줘: meta viewport에 viewport-fit=cover를 넣고, 탭바 padding-bottom을 calc(8px + env(safe-area-inset-bottom, 0px))로. 배경색은 화면 끝까지, 아이콘·글자는 홈 막대 위에 오게 해 줘.",
    en: "Apply the safe area to the mobile web bottom tab bar: add viewport-fit=cover to the meta viewport and set the tab bar padding-bottom to calc(8px + env(safe-area-inset-bottom, 0px)). Paint the background to the screen edge but keep icons and labels above the home indicator.",
    wrong: [
      { text: "아래 여백을 34px 줘", why: "기기마다 홈 막대 높이가 달라 어떤 기기에서는 비고 어떤 기기에서는 겹친다. '안전 영역(env(safe-area-inset-bottom))'이라고 말한다." },
      { text: "화면 끝까지 꽉 채워 줘", slug: "full-bleed", why: "배경을 넓히는 풀블리드만 나오고 글·버튼이 노치 아래로 들어갈 수 있다. 배경은 끝까지, 내용은 안전 영역 안이라고 함께 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "<meta name=\"viewport\" content=\"width=device-width, viewport-fit=cover\">(MDN) — 그래야 화면 전체를 쓰고 안전 영역 값이 생긴다(이 사전의 설명).",
      "padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left) — 필요한 쪽만.",
    ],
    aria: ["보이는 여백이라 ARIA가 필요 없다. 가려진 버튼은 눌리지 않으므로 터치 영역이 안전 영역 안에 있는지 본다(이 사전의 설명)."],
    keyboard: ["키보드 조작은 없다. 초점이 간 요소가 시스템 막대 뒤에 숨지 않게 한다(이 사전의 설명)."],
  },
  sources: [
    { title: "Apple HIG — Layout (Guides and safe areas)", url: "https://developer.apple.com/design/human-interface-guidelines/layout" },
    { title: "MDN — env()", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env" },
    { title: "MDN — <meta name=\"viewport\"> (viewport-fit)", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport" },
    { title: "Android Developers — Display content edge-to-edge", url: "https://developer.android.com/develop/ui/views/layout/edge-to-edge" },
  ],
};

export default term;
