import type { Term } from "../schema";

const term: Term = {
  slug: "icon-stroke-weight",
  nameKo: "아이콘 획 굵기",
  nameEn: "Icon stroke weight",
  category: "style",
  subcategory: "iconography",
  aliases: ["아이콘 획 굵기", "아이콘 선 두께", "아이콘 굵기", "스트로크 굵기", "icon stroke weight", "icon weight", "stroke width", "icon stroke"],
  tagline: "아이콘 선 두께를 맞추고 옆 글자와도 맞춘다",
  summary:
    "아이콘 선의 두께, 그리고 그것을 모든 아이콘·옆 글자와 맞추는 것. 애플 HIG는 '모든 아이콘에 같은 획 굵기를 쓰고', 대체로 '인터페이스 아이콘과 옆 글자의 굵기를 맞추라'고 하며, SF Symbols의 아홉 가지 굵기(ultralight~black)가 San Francisco 시스템 글꼴의 굵기와 짝을 이뤄 옆 글자와 굵기를 정확히 맞출 수 있다고 한다. 머티리얼 3는 '굵기(Weight)는 심볼의 획 굵기를 정하며 thin(100)부터 bold(700)까지'라 하고, 24dp 표준 크기에 가장 가는 굵기를 쓰지 말라 — 최소 200 — 고 하며 서로 다른 굵기를 섞지 말라고 한다. 애틀래시안 아이콘은 1.5px 획 굵기를 쓴다.",
  table: {
    head: ["출처", "굵기", "규칙"],
    rows: [
      ["애플 HIG (SF Symbols)", "9단계 ultralight ~ black", "시스템 글꼴 굵기와 짝 — 옆 글자와 맞춘다"],
      ["머티리얼 3 (Material Symbols)", "100 ~ 700", "24dp에는 최소 200, 섞지 않기"],
      ["애틀래시안", "1.5px", "둥근 모서리 + 날카로운 안쪽 모서리"],
    ],
  },
  usage: [
    "한 화면의 아이콘은 같은 굵기로 맞춘다(애플·머티리얼 3: 섞지 않기).",
    "아이콘과 옆 글자를 함께 쓰면 굵기를 맞춘다 — 애플: 아이콘이나 글자 한쪽을 강조할 때만 다르게.",
    "머티리얼 3 외곽선 아이콘: 획 굵기를 글자 굵기에 맞추거나 일부러 대비되게 조절할 수 있다.",
  ],
  confusables: [
    { slug: "font-weight", diff: "글꼴 굵기는 글자 획의 두께이고, 아이콘 획 굵기는 아이콘 선의 두께다 — 애플은 둘을 맞추라고 하고(SF Symbols 굵기 = SF 글꼴 굵기), 머티리얼 3는 외곽선 아이콘의 획을 글자 굵기에 맞추거나(complement) 일부러 대비되게(contrast) 조절할 수 있다고 한다." },
    { slug: "outlined-filled-icons", diff: "획 굵기는 선의 두께, 외곽선·채움은 속을 채우느냐다." },
    { slug: "border", diff: "테두리는 면을 둘러싼 선이고 아이콘 획 굵기는 아이콘을 그리는 선이다 — 플루언트는 둘 다 선 두께(stroke) 토큰으로 다룬다(이 사전의 설명)." },
    { slug: "icon", diff: "아이콘은 획 굵기 규칙이 적용되는 대상(그림 기호 자체)이고, 아이콘 획 굵기는 선 두께를 맞추는 규칙 하나다." },
  ],
  prompts: {
    ko: "아이콘을 모두 획 굵기 1.5px 외곽선 세트로 통일해 줘. 본문(400) 옆 아이콘은 그대로, 굵은 버튼 글자(600) 옆 아이콘은 2px 버전을 써서 글자와 굵기를 맞추고, 한 화면에 다른 세트를 섞지 마.",
    en: "Unify icons to a single 1.5px-stroke outlined set. Icons next to body text (400) stay as is; next to bold button labels (600) use the 2px version to match the text weight. Don't mix icon sets on one screen.",
    wrong: [
      { text: "아이콘 여러 세트에서 마음에 드는 것만 골라 써", why: "획 굵기와 모양이 달라 섞여 보인다(애플·머티리얼 3: 같은 굵기, 섞지 않기)." },
    ],
  },
  anatomy: {
    markup: ["SVG 아이콘은 stroke-width, 가변 아이콘 글꼴은 font-variation-settings: \"wght\" 400 (머티리얼 3 Weight 축) — 크기를 키워도 굵기가 비례해 굵어지지 않게 vector-effect: non-scaling-stroke를 쓰기도 한다(이 사전의 설명)."],
    aria: ["머티리얼 3: 24dp 아이콘에 가장 가는 굵기를 쓰지 말라(최소 200) — 너무 가늘면 알아보기 어렵다."],
    keyboard: ["아이콘 모양이라 키보드 동작은 바뀌지 않는다."],
  },
  sources: [
    { title: "Apple HIG — Icons", url: "https://developer.apple.com/design/human-interface-guidelines/icons" },
    { title: "Apple HIG — SF Symbols (Weights and scales)", url: "https://developer.apple.com/design/human-interface-guidelines/sf-symbols" },
    { title: "Material Design 3 — Applying icons (Weight)", url: "https://m3.material.io/styles/icons/applying-icons" },
    { title: "Atlassian Design — Iconography (Visual style)", url: "https://atlassian.design/foundations/iconography" },
  ],
};

export default term;
