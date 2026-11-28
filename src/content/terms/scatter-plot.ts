import type { Term } from "../schema";

const term: Term = {
  slug: "scatter-plot",
  nameKo: "산점도",
  nameEn: "Scatter plot",
  category: "components",
  subcategory: "data-viz",
  aliases: ["산점도", "산포도", "분산형 차트", "버블 차트", "거품 차트", "scatter plot", "scatter chart", "scatterplot", "bubble chart", "xy chart"],
  tagline: "점의 가로·세로 위치로 두 값의 관계를 보는 차트",
  summary:
    "데이터 하나를 점 하나로, 가로·세로 위치에 두 값을 놓아 관계를 보는 차트. 카본: 데이터 점으로 두 측정값을 눈금 사이 어디든 찍고, 서로 다른 측정값 사이의 상관을 살핀다. NN/g: 선 차트처럼 보이지만 점을 선으로 잇지 않는다. 애플 HIG: 점 표시 묶음은 두 속성이 어떻게 관련되는지 보여 개별 값을 살피고 튀는 값과 무리를 찾게 돕는다. FT: 이어진 두 변수의 관계를 보이는 표준 방법.",
  kinds: {
    parent: "산점도",
    children: [
      { name: "기본 산점도", note: "가로·세로 위치에 두 값." },
      { name: "버블 차트", note: "점 크기로 세 번째 값(카본, 클라우드스케이프). 원 크기는 반지름이 아니라 넓이로 맞춘다(DVC)." },
      { name: "추세선", note: "점들에 가장 잘 맞는 선(DVC 'Line of Best Fit or Trend Line')." },
    ],
  },
  usage: [
    "광고비와 가입자, 키와 몸무게처럼 두 수치가 함께 움직이는지(상관) 볼 때.",
    "튀는 값(이상치)과 무리(클러스터)를 찾을 때(애플 HIG).",
    "상관은 원인을 뜻하지 않는다 — 추세선은 경향을 보일 뿐(이 사전의 설명).",
  ],
  confusables: [
    { slug: "line-chart", diff: "선 차트는 시간 순서대로 점을 이어 흐름을 본다. 산점도는 점을 잇지 않고 두 값의 관계를 본다(NN/g)." },
  ],
  prompts: {
    ko: "주별 광고비(가로, 만 원)와 가입자(세로, 명)를 산점도로 그려 줘. 점 하나가 한 주, 점선 추세선을 켜고 끌 수 있게. 점마다 '6주: 광고비 72만 원, 가입자 132명' 이름, 축 제목을 꼭 달아 줘.",
    en: "Plot weekly ad spend (x, in 10k KRW) against sign-ups (y) as a scatter plot, one dot per week, with a toggleable dashed trend line. Name each dot like 'Week 6: ad spend 72, sign-ups 132' and label both axes.",
    wrong: [
      { text: "광고비랑 가입자 선 그래프로", slug: "line-chart", why: "광고비 순서로 점을 이으면 시간 흐름처럼 보인다. 두 값의 관계면 '산점도'." },
    ],
  },
  anatomy: {
    markup: ["<svg> <circle>로 점, 가로·세로 두 값 축과 축 제목, 선택: 추세선(<line>)·크기 범례(이 사전의 체험)."],
    aria: ["점마다 두 값(버블이면 세 값)을 이름으로(role=img). 축 제목이 없으면 점 위치를 읽을 수 없다(이 사전의 설명)."],
    keyboard: ["이 사전의 체험: 점 묶음에 Tab 한 번, ←/→로 가로 값 순서대로 다음 점."],
  },
  sources: [
    { title: "Carbon Design System — Simple charts", url: "https://carbondesignsystem.com/data-visualization/simple-charts/" },
    { title: "Nielsen Norman Group — Choosing Chart Types", url: "https://www.nngroup.com/articles/choosing-chart-types/" },
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
    { title: "Data Viz Catalogue — Scatterplot", url: "https://datavizcatalogue.com/methods/scatterplot.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Data Viz Catalogue — Bubble Chart", url: "https://datavizcatalogue.com/methods/bubble_chart.html" },
    { title: "Cloudscape — Charts", url: "https://cloudscape.design/components/charts/" },
  ],
};

export default term;
