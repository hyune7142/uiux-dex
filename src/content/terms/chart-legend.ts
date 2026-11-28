import type { Term } from "../schema";

const term: Term = {
  slug: "chart-legend",
  nameKo: "범례",
  nameEn: "Chart legend",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["범례", "차트 범례", "대화형 범례", "interactive legend", "legend item"],
  tagline: "색·모양이 무엇을 뜻하는지 알려 주는 표",
  summary:
    "차트의 색·무늬·모양이 어떤 계열을 뜻하는지 짝지어 보여 주는 작은 표. 카본: 색·질감 같은 시각 속성을 요약해 차트 요소를 이해하고 데이터를 정확히 해석하게 돕는다 — 되도록 범례를 쓰지 말고 데이터에 직접 이름을 붙인다. 애플 HIG: 표시의 위치와 상관없는 속성(색·모양)을 설명한다. 클라우드스케이프: 범례 항목을 눌러 계열을 보이거나 숨긴다.",
  kinds: {
    parent: "범례",
    children: [
      { name: "보기만 하는 범례", note: "색과 이름의 짝만 보인다." },
      { name: "대화형 범례", note: "올리면 나머지 범주의 불투명도를 30%로 낮추고, 누르면 그 범주만 남긴다(카본). 계열 보이기·숨기기(클라우드스케이프, 패턴플라이)." },
    ],
  },
  usage: [
    "계열이 둘 이상이고 선 끝·막대에 직접 이름을 붙이기 어려울 때.",
    "위치: 카본은 아래, 머티리얼은 데스크톱 아래·휴대폰 위.",
    "범례 항목을 단추로 만들면 눌림 상태(aria-pressed)로 숨김 여부를 알린다(이 사전의 체험).",
  ],
  confusables: [
    { slug: "data-label", diff: "데이터 레이블은 막대·선 끝에 이름·값을 바로 적어 범례를 대신한다(머티리얼·카본). 범례는 따로 떨어진 색 표." },
    { slug: "fieldset", diff: "필드셋의 legend는 폼 칸 묶음의 제목(HTML <legend>)이다. 차트 범례는 색·모양의 뜻을 알려 주는 표 — 이름만 같다." },
  ],
  prompts: {
    ko: "선 차트 아래에 범례를 두고 항목마다 색 네모 + 이름. 범례 항목은 눌러서 그 계열을 숨기거나 보이는 단추(aria-pressed)로, 마우스를 올리거나 초점이 가면 나머지 선의 불투명도를 30%로 낮춰 줘.",
    en: "Put a legend below the line chart with a color swatch and name per item. Make each item a toggle button (aria-pressed) that hides or shows its series, and dim other lines to 30% opacity on hover or focus.",
    wrong: [
      { text: "legend 넣어 줘", slug: "fieldset", why: "폼이 있는 화면이면 필드셋 제목(<legend>)으로 알아들을 수 있다. '차트 범례'라고 말한다." },
    ],
  },
  anatomy: {
    markup: ["<ul> 목록, 항목마다 색 견본(장식) + 이름. 대화형이면 <button aria-pressed>(이 사전의 체험)."],
    aria: ["색 견본은 aria-hidden, 이름은 글자로. 숨긴 계열은 aria-pressed=false(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 범례 단추마다 Tab, Enter·Space로 숨기기·보이기."],
  },
  sources: [
    { title: "Carbon Design System — Legends", url: "https://carbondesignsystem.com/data-visualization/legends/" },
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "PatternFly — Chart guidelines (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/about/charts-guidelines.md" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
  ],
};

export default term;
