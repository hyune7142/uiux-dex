import type { Term } from "../schema";

const term: Term = {
  slug: "font-weight",
  nameKo: "글꼴 굵기",
  nameEn: "Font weight",
  category: "style",
  subcategory: "typography",
  aliases: ["글꼴 굵기", "글자 굵기", "폰트 웨이트", "굵게", "볼드", "세미볼드", "font weight", "font-weight", "bold", "semibold", "weight"],
  tagline: "글자 획의 두께 — 100부터 900까지",
  summary:
    "글자 획이 얼마나 두꺼운지. MDN은 font-weight가 '글꼴의 굵기(진하기)를 정하며, 쓸 수 있는 굵기는 지금 설정된 글꼴에 달려 있다'고 하고, 흔히 100 Thin·300 Light·400 Normal·500 Medium·600 Semi Bold·700 Bold·900 Black 같은 이름과 짝지어진다고 쓴다. 카본은 '굵기는 강조를 더하고 내용의 위계를 나누는 중요한 글자 변수'라 하며, 같은 크기면 굵은 쪽이 늘 더 강조되지만 가는 글자가 굵은 글자보다 훨씬 크면 위계가 더 높을 수 있다고 한다. 애플 HIG는 시스템 글꼴의 굵기를 Ultralight부터 Black까지 둔다.",
  table: {
    head: ["숫자", "흔한 이름 (MDN)"],
    rows: [["100", "Thin (Hairline)"], ["300", "Light"], ["400", "Normal (Regular)"], ["500", "Medium"], ["600", "Semi Bold"], ["700", "Bold"], ["900", "Black (Heavy)"]],
  },
  usage: [
    "크기와 굵기를 함께 맞춰 위계를 만든다 — 카본: 굵기와 크기 짝은 신중히 균형을 잡는다. 애틀래시안도 서로 다른 굵기와 크기로 무엇이 가장 중요한지 보이게 한다고 한다.",
    "카본은 디지털에서 Light·Regular·SemiBold를 쓰고, SemiBold는 구역 제목에 좋지만 긴 글에는 쓰지 말라고 한다.",
    "애플 HIG: 시스템 글꼴이라면 Regular·Medium·Semibold·Bold를 쓰고, 작은 글자에서 보기 어려운 Ultralight·Thin·Light는 피한다.",
    "글꼴에 없는 굵기를 고르면 브라우저가 대체 규칙으로 다른 굵기를 그린다 — 400~500은 500까지 위로 먼저 그다음 아래로, 400 미만은 아래로 먼저, 500 초과는 위로 먼저(MDN) — 가변 글꼴은 대개 더 촘촘한 범위를 지원한다(MDN).",
  ],
  confusables: [
    { slug: "variable-font", diff: "굵기는 획 두께라는 속성이고, 가변 글꼴은 그 굵기(와 폭·기울기 등)를 파일 하나에서 연속으로 고를 수 있게 만든 글꼴 형식이다." },
    { slug: "optical-size", diff: "굵기는 디자이너가 고르는 두께이고, 광학 크기는 같은 굵기라도 글자 크기에 맞춰 획 두께·대비를 글꼴이 조정하는 것이다 — 작은 글자는 획이 더 두껍게 그려진다(MDN)." },
    { slug: "visual-hierarchy", diff: "시각적 위계는 읽는 순서를 정하는 원리이고, 굵기는 그 재료 중 하나다 — 카본: 큰 가는 글자가 작은 굵은 글자보다 위계가 높을 수 있다." },
    { slug: "icon-stroke-weight", diff: "아이콘 획 굵기는 아이콘 선의 두께다 — 애플은 아이콘과 옆 글자의 굵기를 맞추라 하고, SF Symbols의 굵기를 SF 글꼴 굵기와 짝지었다." },
  ],
  prompts: {
    ko: "굵기를 세 단계로만 써 줘: 본문 400, 버튼·라벨 500, 제목 700. 12px 이하 작은 글자에는 300 이하를 쓰지 말고, 강조는 같은 크기에서 굵기로 해 줘.",
    en: "Use only three weights: 400 for body, 500 for buttons and labels, 700 for headings. Never go below 400 for text 12px or smaller, and emphasize within the same size by weight.",
    wrong: [
      { text: "font-weight 650으로", why: "가변 글꼴이 아니면 650이 없어 대체 규칙(500 초과는 더 굵은 쪽부터)에 따라 700 등으로 그려진다(MDN). 글꼴이 지원하는 굵기인지 함께 말한다." },
      { text: "작은 안내 글은 얇게(100)", why: "MDN: 100·200 굵기는 저시력인 사람이 읽기 어렵다, 대비가 낮으면 더. 애플도 작은 글자에 가는 굵기를 피하라고 한다." },
    ],
  },
  anatomy: {
    markup: ["font-weight: 400 | 700 | bold | bolder … — 숫자는 1~1000(흔한 이름은 100~900, MDN). @font-face에 굵기별 파일이나 가변 글꼴의 굵기 범위를 적는다(이 사전의 설명)."],
    aria: ["MDN: font-weight 100(Thin)·200(Extra Light)은 저시력인 사람이 읽기 어려울 수 있다, 특히 색 대비가 낮으면. 강조를 굵기로 했다면 의미가 필요한 곳은 <strong>으로 마크업한다(이 사전의 설명)."],
    keyboard: ["글자 모양이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "MDN — font-weight", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-weight" },
    { title: "Carbon Design System — Typography overview (Weights)", url: "https://carbondesignsystem.com/building-blocks/foundations/typography/overview/" },
    { title: "Apple HIG — Typography", url: "https://developer.apple.com/design/human-interface-guidelines/typography" },
    { title: "Atlassian Design — Applying typography (Visual hierarchy)", url: "https://atlassian.design/foundations/typography/applying-typography" },
  ],
};

export default term;
