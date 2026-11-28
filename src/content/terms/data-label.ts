import type { Term } from "../schema";

const term: Term = {
  slug: "data-label",
  nameKo: "데이터 레이블(값 표시)",
  nameEn: "Data label / Direct labeling",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["데이터 레이블", "데이터 라벨", "값 표시", "값 레이블", "직접 이름 붙이기", "data label", "value label", "direct labeling", "label list"],
  tagline: "막대·점 옆에 값이나 이름을 바로 적은 글",
  summary:
    "막대 위, 점 옆, 선 끝, 조각 안에 값이나 계열 이름을 바로 적은 글. 머티리얼: 데이터에 글 레이블을 붙이면 뜻이 분명해지고 범례가 필요 없어진다 — 단순한 차트는 요소에 직접 이름을 붙일 수 있다. 카본: 차트 안 레이블은 데이터가 예측 가능하고 빈 공간이 넉넉할 때 알맞고, 원형 차트의 레이블은 범주가 전체에서 차지하는 비율을 준다. GSS: 가로 막대 차트는 첫 묶음에 직접 이름을 붙여 범례에 기대지 않을 수 있다.",
  usage: [
    "정확한 값을 읽어야 하는데 막대·점이 몇 개 안 될 때 — 막대 위 값, 조각 안 비율.",
    "선 끝에 계열 이름을 붙여 범례를 대신할 때(직접 이름 붙이기).",
    "점이 많아 글이 겹치면 최고·최저·마지막 값만(이 사전의 설명).",
  ],
  confusables: [
    { slug: "chart-legend", diff: "범례는 색과 이름의 짝을 따로 떨어진 곳에 모은다. 데이터 레이블은 표시 바로 옆에 적어 범례를 대신하기도 한다." },
    { slug: "chart-tooltip", diff: "차트 툴팁은 올리거나 고를 때만 나타나는 상자다. 데이터 레이블은 늘 보이는 글." },
  ],
  prompts: {
    ko: "막대 차트의 막대 위에 값(예: 150)을 9px 글자로 늘 보이게 적고, 선 차트에서는 범례 대신 선 끝에 계열 이름을 계열 색으로 붙여 줘. 글이 겹치면 마지막 값만.",
    en: "Always show each bar's value (e.g. 150) above the bar in small text, and on the line chart replace the legend with series names at the end of each line in the series color. If labels overlap, keep only the last value.",
    wrong: [
      { text: "마우스 올리면 값 보이게 해 줘", slug: "chart-tooltip", why: "올릴 때만 보이는 '차트 툴팁'이 나온다. 늘 보이게 하려면 '데이터 레이블'." },
    ],
  },
  anatomy: {
    markup: ["<svg> <text>를 막대 끝·점 위·선 끝·조각 가운데에(이 사전의 체험)."],
    aria: ["값은 표시의 이름에 이미 있으므로 레이블 글은 aria-hidden(이 사전의 체험)."],
    keyboard: ["조작하지 않는다."],
  },
  sources: [
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
    { title: "Carbon Design System — Legends", url: "https://carbondesignsystem.com/data-visualization/legends/" },
    { title: "Carbon Design System — Chart anatomy", url: "https://carbondesignsystem.com/data-visualization/chart-anatomy/" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
  ],
};

export default term;
