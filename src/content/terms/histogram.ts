import type { Term } from "../schema";

const term: Term = {
  slug: "histogram",
  nameKo: "히스토그램",
  nameEn: "Histogram",
  category: "components",
  subcategory: "data-viz",
  aliases: ["히스토그램", "도수분포 그래프", "도수분포도", "분포 막대", "histogram", "frequency distribution chart"],
  tagline: "값을 구간으로 나눠 개수를 막대로 그린 분포",
  summary:
    "이어진 값을 같은 너비의 구간(bin)으로 나누고 구간마다 몇 개인지 막대로 그려 분포를 보는 차트. 모닝스타 디자인 시스템: 이어진 변수 하나의 분포를 구간(bin)마다 그리며, 막대 높이가 구간 안의 빈도·개수다 — 키·거리·시간처럼 이어진 양적 데이터의 분포를 볼 때 쓴다. DVC: 이어진 구간 위에 데이터의 분포를 보이며, 막대 하나가 구간마다 센 빈도다. 막대 차트는 구간 위의 이어진 변화를 보이지 않는다는 점에서 히스토그램과 다르다. FT: 통계 분포를 보이는 표준 방법 — 데이터의 '모양'이 드러나도록 막대 사이 간격을 작게 둔다.",
  usage: [
    "응답 시간·나이·주문 금액처럼 이어진 값이 어디에 몰리고 얼마나 퍼졌는지 볼 때.",
    "구간 너비에 따라 모양이 달라진다 — 너무 좁으면 들쭉날쭉, 너무 넓으면 뭉개진다(이 사전의 체험).",
    "가로축은 구간 경계 값, 세로축은 개수(빈도)(이 사전의 설명).",
  ],
  confusables: [
    { slug: "bar-chart", diff: "막대 차트는 따로 떨어진 범주(채널·지역)의 값을 비교한다. 히스토그램은 이어진 값을 구간으로 나눠 개수를 세고 막대를 붙여 그린다(DVC)." },
    { slug: "box-plot", diff: "박스 플롯은 분포를 사분위 다섯 숫자로 줄여 여러 묶음을 나란히 비교한다. 히스토그램은 한 묶음의 분포 모양을 자세히 보인다." },
  ],
  prompts: {
    ko: "API 응답 시간 35건을 히스토그램으로 그려 줘. 100ms부터 50ms 너비 구간, 막대 사이 간격은 1px만, 세로축은 건수. 구간 너비를 25·50·100·200ms 중에서 고를 수 있게, 막대마다 '150~200ms: 7건' 이름.",
    en: "Draw 35 API response times as a histogram: 50 ms bins starting at 100 ms, bars nearly touching (1px gap), count on the Y axis. Let users pick bin width (25, 50, 100 or 200 ms) and name each bar like '150–200 ms: 7 requests'.",
    wrong: [
      { text: "응답 시간을 요청마다 막대로", slug: "bar-chart", why: "요청 35개가 막대 35개로 나와 분포가 안 보인다. 구간으로 묶어 세는 '히스토그램'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 붙은 막대(<rect>), 가로축 구간 경계, 세로축 개수(이 사전의 체험)."],
    aria: ["막대마다 구간과 개수를 이름으로(role=img)(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 막대 묶음에 Tab 한 번, ←/→로 다음 구간."],
  },
  sources: [
    { title: "Data Viz Catalogue — Histogram", url: "https://datavizcatalogue.com/methods/histogram.html" },
    { title: "Data Viz Catalogue — Bar Chart", url: "https://datavizcatalogue.com/methods/bar_chart.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Morningstar Design System — Histogram", url: "https://design.morningstar.com/systems/data-visualization/common-charts/histogram" },
  ],
};

export default term;
