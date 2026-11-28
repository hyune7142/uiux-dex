import type { Term } from "../schema";

const term: Term = {
  slug: "pie-chart",
  nameKo: "원 차트·도넛 차트",
  nameEn: "Pie chart / Donut chart",
  category: "components",
  subcategory: "data-viz",
  aliases: ["원 차트", "원그래프", "파이 차트", "도넛 차트", "도넛 그래프", "pie chart", "donut chart", "doughnut chart", "pie graph"],
  tagline: "전체 하나를 조각으로 나눠 몫을 보이는 원",
  summary:
    "원 하나를 전체로 보고 조각의 각도로 몫을 나타내는 차트. 클라우드스케이프: 원·도넛 차트는 한 단위 전체의 몫을 보여 사용자가 전체 안에서 데이터 점끼리 비교하게 하고, 도넛 차트는 가운데를 비운 원 차트로 가운데에 요약 지표를 넣는다. GSS: 범주가 다섯 개 이하이고 두드러진 범주가 있을 때만 쓴다. NN/g는 원 차트(와 그보다 더 도움이 안 되는 도넛 차트)가 대부분의 정보 전달에 약하기로 이름났다고 한다.",
  kinds: {
    parent: "원 차트",
    children: [
      { name: "원(파이)", note: "가운데까지 채운 조각." },
      { name: "도넛", note: "가운데를 비운 원 — 가운데에 합계 같은 요약 숫자(클라우드스케이프, FT)." },
    ],
  },
  table: {
    head: ["출처", "조각 수 권고"],
    rows: [
      ["GSS", "다섯 개 이하, 두드러진 범주가 있을 때"],
      ["클라우드스케이프", "원·도넛 모두 데이터 점 5개까지"],
      ["패턴플라이", "원 차트 한 개에 조각 6개 이하, 도넛도 범주 6개를 넘기지 않게"],
    ],
  },
  usage: [
    "전체에서 한두 조각이 얼마나 큰지 한눈에 보일 때 — 가입 경로, 예산 구성.",
    "조각이 많거나 비슷한 크기끼리 비교해야 하면 막대 차트로(NN/g, 이 사전의 체험에서 7조각으로 바꿔 볼 것).",
    "조각마다 비율을 글로 적거나 표를 함께 준다 — 카본은 1도보다 작은 값은 조각을 그리지 않는다고 밝힌다.",
  ],
  confusables: [
    { slug: "circular-progress", diff: "원형 진행 표시는 작업 하나가 얼마나 끝났는지 링 하나로 보인다. 도넛 차트는 전체를 여러 범주로 나눈 몫을 보인다. 패턴플라이는 사용률 하나를 보이는 '도넛 사용률 차트'를 따로 둔다." },
    { slug: "bar-chart", diff: "막대 차트는 길이로 비교해 조각이 많거나 크기가 비슷해도 차이가 잘 읽힌다(NN/g)." },
    { slug: "treemap", diff: "트리맵도 부분과 전체를 넓이로 보이지만 사각형을 계층으로 겹쳐 나눈다. 원 차트는 한 단계만." },
  ],
  prompts: {
    ko: "6월 가입 경로(웹·앱·매장)를 도넛 차트로 그려 줘. 가운데에 전체 가입자 수 '415명'과 '전체 가입자', 조각마다 이름과 비율을 옆 목록에 글로도 적고, 조각은 5개를 넘기지 마. 조각에 '웹 180명, 전체의 43%' 같은 이름.",
    en: "Draw June sign-up sources (web, app, store) as a donut chart with the total '415' and 'all sign-ups' in the center. List each slice's name and percentage beside it as text, keep it to five slices at most, and give each slice a name like 'Web, 180, 43% of total'.",
    wrong: [
      { text: "진행률 도넛 넣어 줘", slug: "circular-progress", why: "값 하나의 진행률 링이 나온다. 여러 범주의 몫이면 '도넛 차트'." },
      { text: "경로 10개를 원 차트로", slug: "bar-chart", why: "조각이 너무 많아 읽기 어렵다. 많으면 '가로 막대 차트'." },
    ],
  },
  anatomy: {
    markup: ["<svg> <path>로 조각(호), 도넛은 안쪽 반지름을 두고 가운데에 요약 글, 옆에 범례·비율 목록(이 사전의 체험)."],
    aria: ["조각마다 '웹 180명, 전체의 43%'처럼 이름(role=img). 가운데 숫자는 차트 제목·부제에도 적는다(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 조각 묶음에 Tab 한 번, ←/→로 다음 조각."],
  },
  sources: [
    { title: "Cloudscape — Charts", url: "https://cloudscape.design/components/charts/" },
    { title: "Analysis Function (GSS) — Data visualisation: charts", url: "https://analysisfunction.civilservice.gov.uk/policy-store/data-visualisation-charts/" },
    { title: "ONS Service Manual — Pie and doughnut charts", url: "https://service-manual.ons.gov.uk/data-visualisation/chart-types/pie-and-doughnut-charts" },
    { title: "Nielsen Norman Group — Dashboards: Making Charts and Graphs Easier to Understand", url: "https://www.nngroup.com/articles/dashboards-preattentive/" },
    { title: "Carbon Design System — Chart anatomy", url: "https://carbondesignsystem.com/data-visualization/chart-anatomy/" },
    { title: "PatternFly — Pie chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/pie-chart/pie-chart.md" },
    { title: "PatternFly — Donut chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/donut-chart/donut-chart.md" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
  ],
};

export default term;
