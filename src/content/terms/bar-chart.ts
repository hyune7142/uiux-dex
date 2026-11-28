import type { Term } from "../schema";

const term: Term = {
  slug: "bar-chart",
  nameKo: "막대 차트",
  nameEn: "Bar chart / Column chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["막대 차트", "막대그래프", "세로 막대 차트", "가로 막대 차트", "그룹 막대 차트", "누적 막대 차트", "100% 누적 막대", "bar chart", "column chart", "bar graph", "grouped bar chart", "stacked bar chart", "clustered bar chart"],
  tagline: "막대 길이로 범주끼리 값을 견주는 차트",
  summary:
    "범주마다 막대 하나를 세우거나 눕혀 그 길이로 값을 비교하는 차트. 카본: 세로나 가로 막대 표시로 개별 값을 비교하고, 이산 데이터를 견주거나 시간에 따른 추세를 보일 때 쓴다. 클라우드스케이프: 한 계열이든 여러 계열이든 각 데이터 점의 '총량'에 무게를 둔다. NN/g는 막대 차트(세로면 칼럼 차트라고도 부름)가 원 차트 같은 다른 차트보다 이해하기 훨씬 쉽다는 연구를 든다. 값 축은 0에서 시작한다(카본).",
  kinds: {
    parent: "막대 차트",
    children: [
      { name: "세로(칼럼) · 가로", note: "이름이 길면 가로 막대(NN/g). 범주가 많거나 이름이 길 때도 가로(GSS)." },
      { name: "그룹(묶음)", note: "같은 범주 안에서 계열끼리 나란히 비교(카본 grouped bar). GSS는 한 묶음에 막대 4개까지 권한다." },
      { name: "누적", note: "범주 안에서 몫의 기여를 비교(카본). 다만 NN/g는 연구상 누적 막대가 매우 이해하기 어렵다고 한다." },
      { name: "100% 누적", note: "막대 길이를 모두 같게 두고 전체에서 차지하는 비율을 보인다(DVC)." },
      { name: "플로팅(범위) 막대", note: "0이 아니라 최솟값~최댓값 구간을 막대로(카본 Bar (floating), DVC span chart)." },
    ],
  },
  usage: [
    "범주끼리 크기를 비교할 때 — 채널별·지역별·제품별 값(카본·USWDS 'Bar charts are ideal for displaying categorical data').",
    "달·주처럼 몇 안 되는 기간마다의 합을 비교할 때. 흐름 자체가 중요하면 선 차트.",
    "막대는 0에서 시작한다 — 길이로 값을 읽기 때문(카본 'the numerical axis should start at zero', GSS는 막대의 값 축을 끊지 말라고 함).",
    "계열이 여럿이면 그룹(같은 범주 안 비교)과 누적(합계와 몫) 가운데 무엇을 보일지 먼저 정한다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "histogram", diff: "히스토그램은 이어진 값(응답 시간 등)을 구간으로 나눠 몇 개인지 세고 막대를 붙여 그린다. 막대 차트는 따로 떨어진 범주의 값을 간격 둔 막대로 비교한다(DVC)." },
    { slug: "chart", diff: "차트는 막대·선·원 등을 모두 묶어 부르는 말이다. 막대 차트는 그 가운데 길이로 범주를 비교하는 한 종류." },
    { slug: "pie-chart", diff: "원 차트는 전체 하나를 나눈 몫을 조각 각도로 보인다. 막대 차트는 길이로 비교해 조각이 많아도 차이가 더 잘 읽힌다(NN/g)." },
    { slug: "combo-chart", diff: "콤보 차트는 막대 계열과 선 계열을 한 차트에 함께 그린다. 막대 차트는 막대만." },
    { slug: "radar-chart", diff: "레이더 차트는 여러 항목을 둥근 축에 펼쳐 모양으로 보인다. 같은 값을 막대로 그리면 항목마다 길이로 바로 비교된다." },
    { slug: "waterfall-chart", diff: "워터폴은 가운데 막대가 앞 막대 끝에서 떠 있어 증감의 누적을 보인다. 막대 차트는 모든 막대가 0에서 시작한다." },
  ],
  prompts: {
    ko: "채널(웹·앱·매장)별 월 가입자를 그룹 세로 막대 차트로 그려 줘. 세로축은 0부터, 눈금 0·50·100·150·200, 범례는 차트 아래. 막대마다 '3월 웹 150명'처럼 화면 낭독기가 읽을 이름을 주고, 차트 아래 '데이터 표 보기'로 같은 값을 표로도.",
    en: "Draw monthly sign-ups by channel (web, app, store) as a grouped vertical bar chart. Y axis starting at 0 with ticks at 0, 50, 100, 150 and 200, legend below the chart. Give each bar an accessible name such as 'March, web, 150 sign-ups', and add a 'Show data table' toggle under the chart.",
    wrong: [
      { text: "가입자 그래프 그려 줘", slug: "chart", why: "모양을 정하지 않아 선 차트나 원 차트가 나올 수 있다. 범주끼리 비교하려면 '막대 차트'." },
      { text: "응답 시간 막대 차트로 분포 보여 줘", slug: "histogram", why: "이어진 값의 분포는 구간으로 나눠 세는 '히스토그램'이다." },
    ],
  },
  anatomy: {
    markup: ["<svg> 안 막대(<rect>), 값 축·범주 축, 0 기준선, 범례, 제목·부제(이 사전의 체험)."],
    aria: [
      "막대마다 '3월 웹 150명'처럼 이름(role=img + aria-label) — 애플 HIG: 차트는 중요한 표시마다 이름이 필요한 경우가 많다.",
      "축 글자는 보조 기술에서 숨기고(aria-hidden) 값은 막대 이름으로 준다(이 사전의 체험).",
    ],
    keyboard: ["이 사전의 체험: 차트에 Tab 한 번, ←/→로 달, ↑/↓로 계열을 옮기며 툴팁으로 값을 본다. 누르면 툴팁 고정, Esc로 닫기."],
  },
  sources: [
    { title: "Carbon Design System — Simple charts", url: "https://carbondesignsystem.com/data-visualization/simple-charts/" },
    { title: "Cloudscape — Charts", url: "https://cloudscape.design/components/charts/" },
    { title: "Nielsen Norman Group — Choosing Chart Types", url: "https://www.nngroup.com/articles/choosing-chart-types/" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "Data Viz Catalogue — Bar Chart", url: "https://datavizcatalogue.com/methods/bar_chart.html" },
    { title: "Carbon Design System — Axes and labels", url: "https://carbondesignsystem.com/data-visualization/axes-and-labels/" },
    { title: "Data Viz Catalogue — Multi-set Bar Chart", url: "https://datavizcatalogue.com/methods/multiset_barchart.html" },
    { title: "Data Viz Catalogue — Span Chart", url: "https://datavizcatalogue.com/methods/span_chart.html" },
    { title: "Data Viz Catalogue — Stacked Bar Graph", url: "https://datavizcatalogue.com/methods/stacked_bar_graph.html" },
  ],
};

export default term;
