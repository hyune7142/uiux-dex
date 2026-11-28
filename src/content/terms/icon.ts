import type { Term } from "../schema";

const term: Term = {
  slug: "icon",
  nameKo: "아이콘",
  nameEn: "Icon",
  category: "style",
  subcategory: "iconography",
  aliases: ["아이콘", "인터페이스 아이콘", "UI 아이콘", "그림 기호", "글리프", "icon", "icons", "interface icon", "glyph", "UI icon", "symbol icon"],
  tagline: "한 가지 뜻을 한눈에 전하는 작은 그림 기호",
  summary:
    "기능·대상·상태 하나를 작은 그림으로 나타내는 기호. 애플 HIG: 좋은 아이콘은 한 가지 개념을 사람들이 바로 알아보게 표현하는 그래픽 — 인터페이스 아이콘은 '글리프'라고도 부르며, 앱 아이콘과 달리 단순하다. 카본: 아이콘은 생각·대상·행동을 나타내는 시각 기호로, 뜻을 전하고 누를 수 있음을 알리고 주의를 끈다.",
  table: {
    head: ["정할 것", "출처의 지침"],
    rows: [
      ["모양", "아주 단순하게, 앱 안 모든 아이콘의 크기·세부 수준·획 굵기·시점을 맞춘다 (HIG)"],
      ["크기", "16px 판이 기본, 20·24·32px도 — 제품 안에서 크기를 일관되게 (카본)"],
      ["색·대비", "단색, 글자와 같은 대비 4.5:1, 함께 놓인 글자 색과 맞춘다 (카본)"],
      ["누르는 아이콘", "터치 영역 44px 이상 — 패딩으로 늘린다 (카본)"],
      ["형식·대체 글", "벡터(PDF·SVG), 직접 만든 아이콘에는 대체 글(접근성 설명) (HIG)"],
    ],
  },
  usage: [
    "버튼·메뉴·탭·목록 줄에서 글을 돕거나 대신해 뜻을 빨리 알린다.",
    "HIG: 아이콘 무게를 옆 글자 굵기와 맞추고, 비대칭 아이콘은 광학 중앙에 맞춘다.",
    "읽는 방향을 뜻하는 아이콘은 RTL에서 뒤집는다(HIG).",
  ],
  confusables: [
    { slug: "outlined-filled-icons", diff: "외곽선·채움 아이콘은 아이콘 그리는 방식(스타일)의 두 갈래이고, 아이콘은 그 상위 개념(작은 그림 기호 자체)이다." },
    { slug: "icon-button", diff: "아이콘 버튼은 아이콘만 든 누르는 버튼(부품)이고, 아이콘은 버튼·탭·목록 어디에나 쓰는 그림 기호다." },
    { slug: "illustration", diff: "일러스트는 분위기·이야기를 전하는 큰 그림이고, 아이콘은 한 가지 뜻을 전하는 작고 단순한 기호다." },
    { slug: "icon-stroke-weight", diff: "아이콘 획 굵기는 아이콘 선의 두께를 맞추는 규칙 하나이고, 아이콘은 그 규칙들이 적용되는 대상이다." },
  ],
  prompts: {
    ko: "설정 화면 목록 줄마다 24px 외곽선 아이콘을 넣어 줘: 모두 같은 아이콘 세트·획 굵기 2px, 색은 옆 글자와 같은 색. 글과 함께 있으니 아이콘은 aria-hidden=\"true\", SVG로.",
    en: "Add a 24px outlined icon to each settings list row: same icon set and 2px stroke for all, same color as the adjacent text. Since text is present, mark icons aria-hidden=\"true\". Use SVG.",
    wrong: [
      { text: "아이콘 버튼 넣어 줘", slug: "icon-button", why: "누르는 버튼이 나온다. 글 옆에 뜻을 돕는 그림만 원하면 '아이콘'." },
      { text: "귀여운 그림 넣어 줘", slug: "illustration", why: "큰 일러스트가 나올 수 있다. 작고 단순한 기호면 '아이콘'." },
    ],
  },
  anatomy: {
    markup: ["인라인 <svg>(또는 아이콘 글꼴·<img>). 크기는 width·height 속성 또는 1em(이 사전의 설명)."],
    aria: ["글과 함께 있으면 aria-hidden=\"true\". 아이콘만 있으면 그 아이콘을 담은 버튼·링크에 이름(aria-label)을 준다(이 사전의 설명). HIG: 직접 만든 아이콘에 대체 글."],
    keyboard: ["아이콘 자체는 초점을 받지 않는다. 누를 수 있으면 버튼·링크로 감싼다(이 사전의 설명)."],
  },
  sources: [
    { title: "Apple HIG — Icons", url: "https://developer.apple.com/design/human-interface-guidelines/icons" },
    { title: "Carbon Design System — Icons (usage)", url: "https://carbondesignsystem.com/elements/icons/usage/" },
  ],
};

export default term;
