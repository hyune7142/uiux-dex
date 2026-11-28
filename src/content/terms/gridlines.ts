import type { Term } from "../schema";

const term: Term = {
  slug: "gridlines",
  nameKo: "격자선(눈금선)",
  nameEn: "Gridlines",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["격자선", "눈금선", "그리드 선", "보조선", "가이드 선", "gridlines", "grid lines", "chart grid"],
  tagline: "눈금에서 그림 영역을 가로지르는 연한 선",
  summary:
    "눈금에서 그림 영역을 가로질러 뻗어, 축에서 먼 표시의 값을 어림하게 돕는 연한 선. 애플 HIG: 표시가 축 가까이 없을 때 값을 어림하도록 눈금에서 그림 영역을 가로질러 뻗는다 — 너무 많으면 시각적으로 버겁고, 너무 적으면 값을 어림하기 어렵다. GSS: 차트 배경에 깔리는 선이며 대체로 최대 10줄을 권한다.",
  table: {
    head: ["출처", "격자선 수"],
    rows: [
      ["GSS", "대체로 최대 10줄"],
      ["ONS", "데스크톱 6~10줄, 휴대폰 3~6줄"],
      ["애플 HIG", "수치 없음 — 너무 많지도 적지도 않게"],
    ],
  },
  usage: [
    "값을 어림해야 하는 선·막대 차트의 값 축 방향으로 몇 줄.",
    "작은 화면에서는 줄 수를 줄인다(ONS).",
    "데이터보다 눈에 띄지 않게 연한 색, 0 자리 선만 진하게(ONS, 이 사전의 체험).",
  ],
  confusables: [
    { slug: "chart-axis", diff: "축은 가장자리의 기준 자(눈금·레이블·제목)다. 격자선은 그 눈금에서 그림 영역 안으로 뻗은 배경 선." },
    { slug: "reference-line", diff: "기준선은 목표·평균처럼 의미 있는 값 하나에 진하게(대개 점선) 긋는다. 격자선은 같은 간격으로 연하게 깔린다." },
  ],
  prompts: {
    ko: "선 차트 배경에 가로 격자선을 4줄만 연한 회색 1px로 깔고, 0 자리 선만 진하게. 세로 격자선은 빼 줘. 휴대폰 폭에서는 격자선을 3줄로 줄여.",
    en: "Put four light grey 1px horizontal gridlines behind the line chart, with only the zero line darker, and no vertical gridlines. On phone widths reduce them to three.",
    wrong: [
      { text: "그래프에 줄 많이 그어서 값 잘 보이게", why: "격자선이 너무 많으면 데이터보다 격자가 눈에 띈다(애플 HIG). 줄 수를 정해 말한다." },
    ],
  },
  anatomy: {
    markup: ["<svg> <line>을 눈금마다 그림 영역 폭만큼(이 사전의 체험)."],
    aria: ["장식이라 aria-hidden(이 사전의 체험)."],
    keyboard: ["조작하지 않는다."],
  },
  sources: [
    { title: "Apple Human Interface Guidelines — Charts", url: "https://developer.apple.com/design/human-interface-guidelines/charts" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "ONS Service Manual — Axes and gridlines", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines" },
  ],
};

export default term;
