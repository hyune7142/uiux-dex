import type { Term } from "../schema";

const term: Term = {
  slug: "z-pattern",
  nameKo: "Z 패턴",
  nameEn: "Z-pattern layout",
  category: "layout-patterns",
  subcategory: "arrangement",
  aliases: ["Z패턴", "지 패턴", "z pattern", "z-pattern", "z layout", "Z자 배치", "Z자 시선", "시선 흐름 배치", "구텐베르크 다이어그램"],
  tagline: "왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래로 놓는 배치",
  summary:
    "글이 적은 화면에서 눈이 왼쪽 위 → 오른쪽 위 → 대각선으로 왼쪽 아래 → 오른쪽 아래로 Z자를 그리며 훑는다고 보고, 그 네 지점에 로고·메뉴·핵심 내용·행동 버튼을 놓는 배치 방법. 신문 지면의 '구텐베르크 다이어그램'(에드먼드 아널드)에서 나온 실무 경험칙이다. 글이 많은 페이지의 시선은 닐슨 노먼 그룹 시선 추적 연구(2006·2017)의 F 패턴처럼 왼쪽에 몰린다.",
  usage: [
    "글이 적고 그림·버튼이 큰 랜딩 첫 화면, 광고 지면, 가입 안내 한 장.",
    "마지막 지점(오른쪽 아래)에 핵심 행동 버튼을 둔다 — 시선이 끝나는 곳.",
    "기사·검색 결과처럼 글이 많은 화면에는 맞지 않는다(그때는 왼쪽 정렬된 제목·첫 단어가 중요한 F 패턴). 경험칙이므로 실제 사용자 시험으로 확인한다.",
  ],
  confusables: [
    { slug: "zigzag-layout", diff: "Z 패턴은 한 화면 안에서 시선이 지나는 네 지점이다. 지그재그 레이아웃은 그림·글 줄을 아래로 여러 번 좌우 번갈아 쌓는 배치다." },
    { slug: "hero", diff: "히어로는 첫 화면 구역의 이름이고, Z 패턴은 그 안에 요소를 놓는 순서다. 히어로를 Z 패턴으로 짜는 경우가 많다." },
    { slug: "f-pattern", diff: "F 패턴은 글이 많은 화면에서 시선 추적으로 측정된, 위 두 줄 + 왼쪽 세로로 몰리는 읽기 습관이다(피해야 할 결과). Z 패턴은 글이 적은 화면에 요소를 놓는 배치 경험칙이다." },
  ],
  prompts: {
    ko: "랜딩 첫 화면을 Z 패턴으로 배치해 줘. 왼쪽 위 로고, 오른쪽 위 메뉴, 가운데를 가로지르는 큰 제목과 제품 그림, 오른쪽 아래에 '무료로 시작하기' 주 버튼. 마크업 순서도 로고 → 메뉴 → 제목 → 버튼으로 시선 순서와 같게 해 줘.",
    en: "Lay out the landing page's first screen in a Z-pattern: logo top-left, menu top-right, a large headline and product image across the middle, and the primary 'Start for free' button bottom-right. Keep the source order logo → menu → headline → button so it matches the visual reading order.",
    wrong: [
      { text: "지그재그로 배치해 줘", slug: "zigzag-layout", why: "그림·글 줄이 좌우 번갈아 여러 번 쌓이는 긴 배치가 나온다. 한 화면의 네 지점 배치면 'Z 패턴'이라고 말한다." },
      { text: "시선이 잘 가게 배치해 줘", why: "무엇을 어디에 둘지 정해지지 않는다. 네 지점(로고·메뉴·제목·버튼)을 짚어 말한다." },
    ],
  },
  anatomy: {
    markup: [
      "CSS Grid 2열 × 2~3행으로 네 지점을 잡는다(헤더: 로고·메뉴, 아래: 제목·버튼).",
      "문서 순서를 시선 순서와 같게 — order나 grid 배치로 순서를 바꾸지 않는다(WCAG 1.3.2).",
    ],
    aria: ["ARIA는 필요 없다. 화면 낭독기·키보드 사용자는 시선이 아니라 문서 순서를 따르므로 그 순서가 곧 Z 순서여야 한다."],
    keyboard: ["배치 자체에 키 조작은 없다. Tab 순서가 로고 → 메뉴 → 버튼으로 보이는 순서와 맞아야 한다(WCAG 2.4.3)."],
  },
  sources: [
    { title: "Nielsen Norman Group — Text Scanning Patterns: Eyetracking Evidence", url: "https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/" },
    { title: "Nielsen Norman Group — F-Shaped Pattern of Reading on the Web", url: "https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/" },
    { title: "WCAG 2.2 — Understanding 1.3.2 Meaningful Sequence", url: "https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html" },
    { title: "WCAG 2.2 — Understanding 2.4.3 Focus Order", url: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html" },
  ],
};

export default term;
