import type { Term } from "../schema";

const term: Term = {
  slug: "reference-line",
  nameKo: "기준선(임계선·목표선)",
  nameEn: "Reference line / Threshold line",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["임계선", "목표선", "평균선", "한계선", "reference line", "threshold line", "target line", "average line", "reference area"],
  tagline: "목표·평균·한계 같은 값 하나에 그은 선",
  summary:
    "목표·평균·한계처럼 의미 있는 값 하나에 가로(또는 세로)로 그어 데이터와 견주게 하는 선. 클라우드스케이프: 임계는 차트 데이터 영역에 보이는 점선으로, 그 앞뒤 지표를 정하는 데 돕고, 차트 전체에서 바뀌지 않는 고정된 수다. 머티리얼: 임계선은 보이는 데이터에 맥락을 준다. 패턴플라이: 임계 차트로 차트 위 변수의 임계를 시각적으로 지정한다. ONS: 선 주석으로 축 위 특정 시점이나 임계 값을 표시한다.",
  usage: [
    "목표 대비 넘은 달·못 미친 달을 바로 보일 때(목표선), 평균보다 높고 낮은지(평균선), 경보 한계(임계선).",
    "격자선과 구별되게 다른 색·점선과 이름('목표 150')을 붙인다(이 사전의 체험).",
    "값 범위를 띠로 칠하는 기준 구간도 있다(MUI·Recharts Reference area).",
  ],
  confusables: [
    { slug: "gridlines", diff: "격자선은 같은 간격으로 연하게 깔린 배경 선이다. 기준선은 뜻이 있는 값 하나에만 진하게 긋는다." },
    { slug: "chart-axis", diff: "0 기준선은 축의 일부로 0의 자리를 나타낸다. 목표·평균선은 데이터에 맥락을 더하는 기준선." },
    { slug: "chart-annotation", diff: "주석은 사건·이유를 적는 글이 주인공이다. 기준선은 값 하나를 선으로 보이는 것이 주인공." },
  ],
  prompts: {
    ko: "웹 월 가입자 막대 차트에 목표 150명 기준선을 주황 점선으로 긋고 오른쪽 끝에 '목표 150' 이름을 붙여 줘. 평균선은 회색 실선으로 켜고 끌 수 있게, 상태 글에 목표를 넘은 달 수를 알려 줘.",
    en: "Draw a dashed orange target line at 150 on the monthly web sign-ups bar chart, labelled 'Target 150' at the right end. Add a toggleable grey average line, and announce how many months met the target.",
    wrong: [
      { text: "150에 격자선 하나 더 그어 줘", slug: "gridlines", why: "연한 격자선은 뜻이 드러나지 않는다. 목표를 보이려면 이름 붙인 '기준선(목표선)'." },
    ],
  },
  anatomy: {
    markup: ["<svg> <line stroke-dasharray> + 이름 <text>(이 사전의 체험)."],
    aria: ["선은 aria-hidden, 목표 값과 넘은 개수는 글(상태 알림·제목)로(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 목표 값은 범위 입력(←/→)으로 바꿔 본다."],
  },
  sources: [
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "Material Design 2 — Data visualization", url: "https://m2.material.io/design/communication/data-visualization.html" },
    { title: "PatternFly — Threshold chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/threshold-chart/threshold-chart.md" },
    { title: "ONS Service Manual — Annotations", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/annotations" },
  ],
};

export default term;
