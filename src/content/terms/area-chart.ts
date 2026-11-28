import type { Term } from "../schema";

const term: Term = {
  slug: "area-chart",
  nameKo: "영역 차트",
  nameEn: "Area chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["영역 차트", "면적 차트", "누적 영역 차트", "영역 그래프", "area chart", "area graph", "stacked area chart"],
  tagline: "선 아래를 채워 양과 누적 구성을 보이는 차트",
  summary:
    "선 차트와 같지만 선 아래를 색이나 무늬로 채운 차트. 카본: 선 아래 영역을 채운다. 패턴플라이: 모양과 쓰임은 선 차트와 비슷하지만 채움으로 시각적 강조를 주고, 아래 채움은 누적 데이터를 나타내기도 한다. 클라우드스케이프: 계열을 쌓아 시간에 따른 부분과 전체의 관계를 강조한다. FT: 합계의 변화는 잘 보이지만 구성 요소의 변화는 보기 매우 어려우니 조심해서 쓴다.",
  kinds: {
    parent: "영역 차트",
    children: [
      { name: "누적 영역", note: "계열을 차례로 쌓아 맨 위가 전체 합계(카본 Area (stacked), 머티리얼 stacked area)." },
      { name: "겹친 영역", note: "계열마다 바닥부터 칠해 겹친다. 머티리얼은 계열이 둘보다 많으면 권하지 않는다." },
    ],
  },
  usage: [
    "전체 합계의 흐름과 그 안의 구성(채널별 몫)을 함께 보일 때 — 누적 영역.",
    "쌓지 않는 데이터에는 쓰지 않는다 — 클라우드스케이프 'Don't use area charts for non-stacked data. Instead, use line series.'",
    "영역은 바닥(0)부터 칠하므로 세로축을 0에서 시작한다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "line-chart", diff: "선 차트는 선만 그려 여러 계열의 추세를 비교한다. 영역 차트는 아래를 채워 양과 누적을 강조한다." },
  ],
  prompts: {
    ko: "웹·앱·매장 월 가입자를 누적 영역 차트로 그려 줘. 맨 위 선이 전체 합계가 되게 쌓고, 띠마다 다른 색, 세로축은 0부터. 마우스를 올리면 그 달의 계열별 값과 합계를 툴팁으로.",
    en: "Draw monthly sign-ups for web, app and store as a stacked area chart so the top edge is the total. One color per band, Y axis from 0. On hover, show each series and the total for that month in a tooltip.",
    wrong: [
      { text: "세 채널 추이를 영역 차트로 겹쳐 그려 줘", slug: "line-chart", why: "쌓지 않은 영역 셋이 서로 가린다. 계열끼리 추세 비교면 '선 차트'." },
    ],
  },
  anatomy: {
    markup: ["<svg> <path>로 채운 영역 + 위쪽 선. 누적이면 아래 계열의 위 끝이 다음 계열의 바닥(이 사전의 체험)."],
    aria: ["영역은 장식(aria-hidden), 데이터 점에 이름(role=img). 누적이면 이름에 계열 값을 적는다(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 차트에 Tab 한 번, ←/→로 달, ↑/↓로 계열."],
  },
  sources: [
    { title: "Carbon Design System — Simple charts", url: "https://carbondesignsystem.com/data-visualization/simple-charts/" },
    { title: "PatternFly — Area chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/area-chart/area-chart.md" },
    { title: "Cloudscape — Charts", url: "https://cloudscape.design/components/charts/" },
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Data Viz Catalogue — Stacked Area Graph", url: "https://datavizcatalogue.com/methods/stacked_area_graph.html" },
  ],
};

export default term;
