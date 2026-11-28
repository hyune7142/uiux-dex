import type { Term } from "../schema";

const term: Term = {
  slug: "combo-chart",
  nameKo: "콤보 차트(막대+선)",
  nameEn: "Combo chart / Mixed chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["콤보 차트", "혼합 차트", "막대 선 차트", "이중 축 차트", "combo chart", "mixed chart", "line and column chart", "dual axis chart", "composed chart"],
  tagline: "막대와 선을 한 차트에 겹쳐 양과 비율을 함께",
  summary:
    "서로 다르지만 관련된 계열을 막대와 선처럼 다른 표시로 한 차트에 그린다. 클라우드스케이프: 혼합 차트는 서로 다르지만 관련된 데이터 계열을 한 차트에 보이며, 한 계열은 막대, 하나 이상은 선으로 그린다(예: 전송한 총량은 막대, 평균은 선). FT: 양(막대)과 비율(선)의 관계를 보이기 좋다. 단위가 달라 오른쪽에 축을 하나 더 두는 이중 축은 GSS가 대체로 권하지 않고, ONS는 오해를 낳고 해석하기 어려워 피하라고 한다.",
  usage: [
    "같은 기간의 양(가입자·매출)과 비율(전환율·성장률)을 함께 볼 때.",
    "이중 축은 눈금 잡기에 따라 두 계열이 교차·추월하는 것처럼 보이게 만들 수 있다 — 꼭 써야 하면 축마다 색과 단위를 분명히(이 사전의 설명). 아니면 차트를 둘로 나눈다.",
    "애플 HIG: 표시 종류를 섞는 것이 차트를 분명하게 할 때 섞는 것을 고려한다.",
  ],
  confusables: [
    { slug: "bar-chart", diff: "막대 차트는 막대 계열만. 콤보 차트는 막대 위에 선 계열을 겹쳐 다른 성격의 값을 함께 보인다." },
    { slug: "line-chart", diff: "선 차트는 선만. 콤보 차트는 양을 막대로, 비율·평균을 선으로 나눠 그린다." },
  ],
  prompts: {
    ko: "월 가입자는 파란 막대(왼쪽 축, 명), 전환율은 주황 선(오른쪽 축, %)으로 그린 콤보 차트를 만들어 줘. 두 축 눈금 글자를 계열 색으로 맞추고, 툴팁엔 그 달의 두 값을 함께. 데이터 표 보기도 넣어 줘.",
    en: "Build a combo chart with monthly sign-ups as blue bars (left axis, people) and conversion rate as an orange line (right axis, %). Color each axis's tick labels to match its series, show both values for the month in the tooltip, and add a data table toggle.",
    wrong: [
      { text: "가입자랑 전환율 막대 차트로 같이", slug: "bar-chart", why: "단위가 다른 두 값을 같은 막대로 그리면 비율이 바닥에 눌린다. 양은 막대, 비율은 선인 '콤보 차트'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 막대(<rect>) + 선(<path>), 왼쪽 축(막대 단위), 이중 축이면 오른쪽 축(선 단위)·축 제목(이 사전의 체험)."],
    aria: ["달마다 두 값을 한 이름에 — '3월 가입자 324명, 전환율 2.6%'(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 차트에 Tab 한 번, ←/→로 달."],
  },
  sources: [
    { title: "Cloudscape — Charts", url: "https://cloudscape.design/components/charts/" },
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "Carbon Design System — Simple charts", url: "https://carbondesignsystem.com/data-visualization/simple-charts/" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "ONS Service Manual — Axes and gridlines", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
  ],
};

export default term;
