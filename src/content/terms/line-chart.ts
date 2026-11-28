import type { Term } from "../schema";

const term: Term = {
  slug: "line-chart",
  nameKo: "선 차트(꺾은선 그래프)",
  nameEn: "Line chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["선 차트", "꺾은선 그래프", "선 그래프", "꺾은선 차트", "계단형 선 차트", "다중 선 차트", "line chart", "line graph", "stepped line chart", "multi-line chart"],
  tagline: "점을 선으로 이어 시간에 따른 추세를 보는 차트",
  summary:
    "일정한 간격의 값을 선으로 이어 흐름과 추세를 보이는 차트. 카본: 일정한 간격으로 데이터를 찍고 선으로 이어, 시간에 따른 추세를 보이고 여러 데이터를 비교한다. 애플 HIG: 선이 한 계열의 값을 모두 잇고, 선의 기울기가 값 사이 변화의 크기를 드러낸다. USWDS: 이어진 선으로 시간에 따른 추세를 그리기에 알맞다.",
  kinds: {
    parent: "선 차트",
    children: [
      { name: "기본 선", note: "점을 곧게 잇는다. 데이터를 모은 시점은 데이터 점(마커)으로 분명히(NN/g)." },
      { name: "계단형 선", note: "점과 점 사이를 계단 모양으로(카본 stepped line) — 값이 다음 시점까지 그대로였다는 뜻." },
      { name: "다중 선", note: "여러 계열을 한 차트에(머티리얼 multi-line). DVC는 한 그래프에 선 3~4개를 넘기지 말고 작은 배수로 나누라고 한다." },
    ],
  },
  usage: [
    "가입자·매출·접속 수처럼 시간에 따라 이어지는 값의 추세를 볼 때.",
    "값이 빠진 기간은 잇지 않는다 — 카본 'Never interpolate between periods when data is unavailable.', GSS도 빠진 점 양쪽을 잇지 말라고 한다.",
    "세로축 시작점은 출처마다 다르다 — 카본·ONS·HIG는 선 차트는 0에서 시작하지 않아도 된다고 하고, USWDS는 '선 차트의 원점은 분명히 밝히지 않는 한 0에서 시작한다'고 한다. 잘라 시작하면 그렇다고 분명히 적는다.",
    "계열이 많아 엉키면 강조할 선만 색을 주거나 작은 배수로 나눈다.",
  ],
  confusables: [
    { slug: "area-chart", diff: "영역 차트는 선 아래를 색으로 채워 양·누적을 강조한다. 쌓지 않는 데이터에는 영역 대신 선을 쓰라고 한다(클라우드스케이프)." },
    { slug: "scatter-plot", diff: "산점도는 점을 잇지 않고 두 값의 관계를 본다. 선 차트는 시간 순서대로 점을 이어 흐름을 본다(NN/g)." },
    { slug: "chart", diff: "차트는 모든 종류를 묶어 부르는 말이다. 선 차트는 그 가운데 시간 흐름을 선으로 보이는 종류." },
    { slug: "combo-chart", diff: "콤보 차트는 선과 막대를 한 차트에 함께 그린다(양은 막대, 비율은 선)." },
    { slug: "sparkline", diff: "스파크라인은 축 없이 글자 크기로 줄여 숫자 옆에서 흐름만 보인다. 선 차트는 축·눈금·범례를 갖춘 본 차트." },
  ],
  prompts: {
    ko: "웹·앱·매장 월 가입자를 다중 선 차트로 그려 줘. 데이터 점에 동그란 마커, 4월처럼 값이 없는 달은 선을 끊어(잇지 말고). 마우스를 올리거나 ←/→로 옮기면 그 달의 세 계열 값을 한 툴팁에 모아 보여 줘.",
    en: "Draw monthly sign-ups for web, app and store as a multi-line chart with round markers on each data point. Break the line where a month has no data instead of interpolating. On hover or ←/→, show one tooltip with all three series for that month.",
    wrong: [
      { text: "선 아래 색 채워서 추이 보여 줘", slug: "area-chart", why: "선 아래를 채우면 '영역 차트'가 된다. 쌓지 않는 여러 계열이면 서로 가려 읽기 어렵다." },
      { text: "점으로 찍어 줘", slug: "scatter-plot", why: "점만 찍으면 순서가 사라진 '산점도'처럼 보인다. 시간 흐름이면 선으로 잇는다." },
    ],
  },
  anatomy: {
    markup: ["<svg> <path>로 선, <circle>로 데이터 점, 값 축·시간 축, 범례(이 사전의 체험)."],
    aria: ["선은 장식(aria-hidden)이고, 데이터 점마다 '4월 앱 128명'처럼 이름(role=img) — 이 사전의 체험. 애플 HIG: 이름은 '6/6'보다 '6월 6일'처럼 풀어 쓴다."],
    keyboard: ["이 사전의 체험: 차트에 Tab 한 번, ←/→로 달, ↑/↓로 선(계열)을 옮긴다. 축 툴팁이 그 달의 모든 계열 값을 함께 보인다."],
  },
  sources: [
    { title: "Carbon Design System — Simple charts", url: "https://carbondesignsystem.com/data-visualization/simple-charts/" },
        { title: "U.S. Web Design System — Data visualizations", url: "https://designsystem.digital.gov/components/data-visualizations/" },
    { title: "Nielsen Norman Group — Choosing Chart Types", url: "https://www.nngroup.com/articles/choosing-chart-types/" },
    { title: "Data Viz Catalogue — Line Graph", url: "https://datavizcatalogue.com/methods/line_graph.html" },
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "Carbon Design System — Axes and labels", url: "https://carbondesignsystem.com/data-visualization/axes-and-labels/" },
  ],
};

export default term;
