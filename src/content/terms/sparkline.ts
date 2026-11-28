import type { Term } from "../schema";

const term: Term = {
  slug: "sparkline",
  nameKo: "스파크라인",
  nameEn: "Sparkline",
  category: "components",
  subcategory: "data-viz",
  aliases: ["스파크라인", "미니 차트", "작은 추이 그래프", "인라인 차트", "sparkline", "spark line", "mini chart", "micro chart", "tiny chart"],
  tagline: "숫자 옆에 축 없이 넣은 작은 추이 선",
  summary:
    "숫자·표 칸 옆에 축 없이 작게 넣어 흐름만 보여 주는 차트. 패턴플라이: 데이터를 살피고 추세와 패턴을 이해하게 돕는 작은 차트로, 표·보고서·대시보드에 흔히 쓰이며 가로·세로축 없이 보이기를 권한다. CDC(COVE): 보통 선 차트의 세부를 많이 뺀 한 계열짜리 선 차트로, 한눈에 정보를 주며 여러 개를 묶어 시간에 따른 추세를 비교할 때 특히 도움이 된다.",
  usage: [
    "통계 카드·데이터 표 칸 옆에서 '오르는지 내리는지'를 숫자와 함께 보일 때.",
    "축 없이 흐름(모양)만 — 정확한 값은 옆 숫자나 표로. 최고·최저 값을 강조하는 데도 쓴다(패턴플라이). 이 사전의 체험은 점으로 표시한다.",
    "여러 개를 묶으면 되도록 세로로 쌓고, 시작·끝 시점과 점 개수를 같게 맞춘다(CDC).",
  ],
  confusables: [
    { slug: "line-chart", diff: "선 차트는 축·눈금·범례를 갖춘 본 차트다. 스파크라인은 축 없이 글자 크기로 줄여 흐름만 보인다." },
    { slug: "stat-card", diff: "통계 카드는 지표 하나를 큰 숫자로 보이는 카드다. 스파크라인은 그 숫자 옆에 넣는 작은 추이 그림 — 둘을 함께 쓰는 일이 많다." },
  ],
  prompts: {
    ko: "지표 목록(주간 가입자·평균 응답 시간·환불 요청)마다 큰 숫자 오른쪽에 최근 12주 스파크라인을 넣어 줘. 축·눈금 없이 선 하나, 최고는 청록 점·최저는 주황 점. 그림 이름은 '주간 가입자 최근 12주 추세: 120명에서 204명, 최고 204·최저 120'.",
    en: "In the KPI list (weekly sign-ups, avg response time, refund requests), put a 12-week sparkline to the right of each big number: one line, no axes or ticks, highest point teal and lowest orange. Name each like 'Weekly sign-ups, last 12 weeks: 120 to 204, high 204, low 120'.",
    wrong: [
      { text: "카드마다 작은 선 차트 넣어 줘", slug: "line-chart", why: "축·눈금·범례가 붙은 차트가 줄어든 채 들어와 숫자가 읽히지 않는다. 축 없는 '스파크라인'." },
    ],
  },
  anatomy: {
    markup: ["작은 <svg>(글자 몇 개 너비) 안 <polyline> 하나, 선택: 최고·최저 <circle>(이 사전의 체험)."],
    aria: ["role=img 하나에 '처음 값 → 마지막 값, 최고·최저'를 이름으로(이 사전의 체험)."],
    keyboard: ["조작하지 않는다."],
  },
  sources: [
    { title: "PatternFly — Sparkline chart (docs source)", url: "https://raw.githubusercontent.com/patternfly/patternfly-org/main/packages/documentation-site/patternfly-docs/content/components/charts/sparkline-chart/sparkline-chart.md" },
    { title: "CDC COVE — Sparkline", url: "https://www.cdc.gov/cove/data-visualization-types/sparkline.html" },
  ],
};

export default term;
