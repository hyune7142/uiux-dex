import type { Term } from "../schema";

const term: Term = {
  slug: "radar-chart",
  nameKo: "레이더 차트(거미줄 차트)",
  nameEn: "Radar chart / Spider chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["레이더 차트", "거미줄 차트", "방사형 차트", "스파이더 차트", "radar chart", "spider chart", "web chart", "star plot"],
  tagline: "가운데서 뻗은 축들에 여러 항목 값을 펼친 모양",
  summary:
    "가운데에서 뻗은 여러 축에 항목마다 값을 찍고 이어 다각형 모양으로 보이는 차트. CDC(COVE): 관련된 여러 지표를 둥글게 놓인 각 축에 보여 여러 차원에 걸친 성과·상태의 전체 '모양'을 보게 하며, 같은 척도의 여러 변수를 비교하거나 강점·약점 같은 윤곽을 볼 때 쓰고, 변수가 너무 많거나 척도가 다르면 쓰지 않는다. DVC: 거미줄 차트·웹 차트·폴라 차트·별 그림으로도 불리며, 변수마다 가운데에서 시작하는 축을 준다. FT: 여러 변수의 값을 좁은 곳에 보이는 방법이지만 변수 순서를 읽는 사람이 이해하기 쉽게 정해야 한다. NN/g: 원 차트·게이지·레이더 차트 같은 둥근 그래프는 양의 관계를 잘 전하지 못한다.",
  usage: [
    "능력치·제품 평가처럼 같은 척도의 항목 대여섯 개를 한 모양으로 요약할 때 — 척도가 다르거나 항목이 너무 많으면 쓰지 않는다(CDC).",
    "변수는 읽는 사람이 이해하기 쉬운 순서로 놓는다(FT). 순서를 바꾸면 모양도 달라진다(이 사전의 설명).",
    "항목끼리 값을 정확히 비교해야 하면 같은 데이터를 막대 차트로(NN/g, 이 사전의 체험).",
  ],
  confusables: [
    { slug: "bar-chart", diff: "막대 차트는 같은 값을 길이로 나란히 놓아 항목마다 정확히 비교된다. 레이더 차트는 모양으로 전체 강약을 요약한다." },
  ],
  prompts: {
    ko: "우리 앱과 경쟁 앱의 평가(속도·가격·디자인·지원·기능, 5점 만점)를 레이더 차트로 그려 줘. 1~5점 동심 다각형 격자, 앱마다 다른 색 반투명 면. 같은 데이터를 그룹 막대 차트로 바꿔 보는 토글도 달아 줘.",
    en: "Draw ratings for our app vs. a competitor (speed, price, design, support, features; out of 5) as a radar chart with concentric 1–5 grid polygons and one translucent color per app. Add a toggle that shows the same data as a grouped bar chart.",
    wrong: [
      { text: "다섯 항목 원 차트로 비교해 줘", slug: "pie-chart", why: "원 차트는 전체를 나눈 몫이라 서로 독립인 점수에 맞지 않는다. 항목별 점수 모양이면 '레이더 차트', 정확한 비교면 '막대 차트'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 축(<line>)·동심 다각형 격자·계열 다각형(<polygon>)·꼭짓점(<circle>)(이 사전의 체험)."],
    aria: ["항목(꼭짓점)마다 '디자인: 우리 앱 5점, 경쟁 앱 3점' 이름(role=img)(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 꼭짓점 묶음에 Tab 한 번, ←/→로 다음 항목."],
  },
  sources: [
    { title: "Data Viz Catalogue — Radar Chart", url: "https://datavizcatalogue.com/methods/radar_chart.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Nielsen Norman Group — Dashboards: Making Charts and Graphs Easier to Understand", url: "https://www.nngroup.com/articles/dashboards-preattentive/" },
    { title: "CDC COVE — Radar Charts", url: "https://www.cdc.gov/cove/data-visualization-types/radar-charts.html" },
  ],
};

export default term;
