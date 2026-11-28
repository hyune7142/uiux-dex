import type { Term } from "../schema";

const term: Term = {
  slug: "bullet-chart",
  nameKo: "불릿 차트",
  nameEn: "Bullet chart / Bullet graph",
  category: "components",
  subcategory: "data-viz",
  aliases: ["불릿 차트", "불릿 그래프", "목표 대비 막대", "실적 대비 목표 차트", "bullet chart", "bullet graph"],
  tagline: "실적 막대에 목표선과 평가 구간을 겹친 차트",
  summary:
    "실적 막대 하나에 목표 표시와 평가 구간(나쁨·보통·좋음) 띠를 겹쳐, 목표 대비 어디쯤인지 좁은 곳에 보이는 차트. 패턴플라이: 목표값과 기준값(임계)으로 동적인 값을 재는, 막대 차트의 확장으로 볼 수 있다. DVC: 스티븐 퓨(Stephen Few)가 대시보드 게이지·미터의 대안으로 만들었고, 목표를 가리키는 선 표시를 '비교 측정값(Comparative Measure)'이라 부른다.",
  usage: [
    "매출·처리량처럼 목표가 있는 지표를 대시보드에 여러 줄로 쌓아 볼 때 — 도넛 차트보다 자리를 덜 차지한다(패턴플라이). DVC는 대시보드 게이지·미터의 대안으로 나왔다고 한다.",
    "목표를 넘거나 못 미친 정도(초과·미달)를 함께 보일 때(패턴플라이).",
    "평가 구간은 회색 진하기로, 실적 막대는 진한 색, 목표는 세로 선으로(이 사전의 체험).",
  ],
  confusables: [
    { slug: "meter", diff: "미터는 범위 안 값 하나를 막대 하나로 보인다. 불릿 차트는 거기에 목표선과 평가 구간을 더해 '목표 대비'를 보인다." },
    { slug: "progress-bar", diff: "진행 막대는 작업이 얼마나 끝났는지(0~100%)를 보인다. 불릿 차트는 지표 실적을 목표·구간과 견준다 — 목표선을 빼면 진행 막대처럼 보인다." },
  ],
  prompts: {
    ko: "이번 분기 매출 불릿 차트를 만들어 줘. 0~120억 원 가로 막대, 뒤에 회색 진하기가 다른 평가 구간 3개(0~60 나쁨, 60~90 보통, 90~120 좋음), 실적은 가운데 진한 막대, 목표 100억 원은 주황 세로선. 화면 낭독기에는 '실적 92억 원, 목표의 92%, 좋음 구간'.",
    en: "Build a bullet chart for this quarter's revenue: a 0–120 horizontal scale with three grey qualitative bands behind (0–60 poor, 60–90 fair, 90–120 good), the actual value as a dark bar in the middle and the 100 target as an orange vertical line. For screen readers: 'Actual 92, 92% of target, good range'.",
    wrong: [
      { text: "매출 게이지 넣어 줘", slug: "meter", why: "둥근 게이지(미터)가 나와 목표와 구간을 보이기 어렵고 자리를 많이 차지한다. 목표 대비면 '불릿 차트'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 평가 구간 띠(<rect> 여러 개) + 실적 막대 + 목표 선(<line>) + 눈금(이 사전의 체험)."],
    aria: ["차트 전체를 role=img 하나로 — '실적 92억 원, 목표의 92%, 좋음 구간'(이 사전의 체험)."],
    keyboard: ["차트 자체는 조작하지 않는다. 이 사전의 체험은 실적 값을 범위 입력(←/→)으로 바꿔 본다."],
  },
  sources: [
    { title: "PatternFly — Bullet chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/bullet-chart/bullet-chart.md" },
    { title: "Data Viz Catalogue — Bullet Graph", url: "https://datavizcatalogue.com/methods/bullet_graph.html" },
  ],
};

export default term;
