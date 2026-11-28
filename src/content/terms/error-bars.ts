import type { Term } from "../schema";

const term: Term = {
  slug: "error-bars",
  nameKo: "오차 막대(불확실성 범위)",
  nameEn: "Error bars / Uncertainty range",
  category: "components",
  subcategory: "chart-parts",
  aliases: ["오차 막대", "에러 바", "신뢰 구간 표시", "신뢰 띠", "불확실성 범위", "error bars", "error bar", "confidence interval", "uncertainty band"],
  tagline: "추정값 둘레에 실제 값이 있을 법한 범위를 그린 표시",
  summary:
    "추정값(점·막대) 위아래로 실제 값이 있을 법한 범위를 수염이나 음영으로 그린 표시. 클라우드스케이프: 데이터의 불확실성이나 변동을 나타내는 시각 표시로, 데이터 점이 얼마나 정확한지 범위로 보여 준다. DVC: 추정 오차나 불확실성을 나타내 측정이 얼마나 정확한지 대강 알게 한다. ONS: 불확실성은 가운데 추정값 둘레의 음영 띠로 보이며, 막대·세로 막대 차트에 오차 막대를 쓰지 않는다(해석하기 더 어렵다).",
  kinds: {
    parent: "불확실성 표시",
    children: [
      { name: "오차 막대", note: "점·막대 위아래의 수염(클라우드스케이프, DVC)." },
      { name: "신뢰 띠", note: "선 둘레의 음영 범위(ONS)." },
    ],
  },
  usage: [
    "표본 조사 결과·예측처럼 값이 '추정'일 때 — 차이가 범위 안이면 확실한 차이라 말하기 어렵다(이 사전의 설명).",
    "출처끼리 권고가 엇갈린다: 클라우드스케이프는 선·막대·혼합 차트에 쓰고 산점도·그룹 막대에는 쓰지 말라고 하고, ONS는 막대 대신 범위가 있는 점 차트를 쓴다.",
    "범위가 무엇인지(표준 편차, 95% 신뢰 구간 등)를 부제·범례에 적는다(이 사전의 설명).",
  ],
  confusables: [
    { slug: "box-plot", diff: "박스 플롯의 수염은 데이터가 퍼진 범위(분포)다. 오차 막대는 추정값이 얼마나 정확한지(불확실성)를 보인다 — 모양은 비슷해도 뜻이 다르다." },
  ],
  prompts: {
    ko: "채널별 만족도(표본 조사 추정)를 점 차트로 그리고 점마다 95% 신뢰 구간 오차 막대를 달아 줘. 부제에 '95% 신뢰 구간', 점 이름에 '매장 만족도 69점, 95% 신뢰 구간 60~78점'. 추이 차트에서는 선 둘레 음영 띠로.",
    en: "Plot satisfaction by channel (survey estimates) as a dot chart with 95% confidence-interval error bars, note '95% CI' in the subtitle, and name each dot like 'Store 69, 95% CI 60–78'. For the trend chart, use a shaded band around the line instead.",
    wrong: [
      { text: "만족도에 박스 플롯 그려 줘", slug: "box-plot", why: "응답들의 분포(사분위)가 나온다. 추정값의 정확도를 보이려면 '오차 막대(신뢰 구간)'." },
    ],
  },
  anatomy: {
    markup: ["<svg> 점(<circle>) + 위아래 수염(<line> 셋), 또는 선 둘레 <path> 음영(이 사전의 체험)."],
    aria: ["점 이름에 추정값과 범위를 함께(이 사전의 체험)."],
    keyboard: ["조작하지 않는다."],
  },
  sources: [
    { title: "Cloudscape — Cartesian charts (usage)", url: "https://cloudscape.design/components/cartesian-chart/?tabId=usage" },
    { title: "Data Viz Catalogue — Error Bars", url: "https://datavizcatalogue.com/methods/error_bars.html" },
    { title: "ONS Service Manual — Showing uncertainty in charts", url: "https://service-manual.ons.gov.uk/data-visualisation/guidance/showing-uncertainty-in-charts" },
  ],
};

export default term;
