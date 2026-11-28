import type { Term } from "../schema";

const term: Term = {
  slug: "box-plot",
  nameKo: "박스 플롯(상자 수염 그림)",
  nameEn: "Box plot / Box and whisker plot",
  category: "components",
  subcategory: "data-viz",
  aliases: ["박스 플롯", "상자 수염 그림", "상자 그림", "박스 차트", "box plot", "box and whisker plot", "boxplot", "whisker chart"],
  tagline: "사분위 상자와 수염으로 분포를 줄여 비교",
  summary:
    "값 묶음의 분포를 상자(가운데 절반)·중앙값 선·수염(퍼진 범위)으로 줄여 그린 차트. 모닝스타 디자인 시스템: 데이터를 최솟값·아래 사분위·중앙값·위 사분위·최댓값 다섯 값으로 요약해 분포를 보이며, 데이터가 어떻게 퍼지고 어디에 몰리는지, 튀는 값(outlier)을 쉽게 보게 한다. DVC: 사분위로 데이터 분포를 간편하게 보이며, 상자에서 뻗은 선을 '수염'이라 부른다. FT: 중앙값(가운데)과 데이터의 범위를 보여 여러 분포를 요약한다.",
  usage: [
    "채널·지역·버전별 응답 시간처럼 여러 묶음의 분포를 나란히 비교할 때.",
    "튀는 값은 수염 밖 점으로 따로 보인다. 수염 끝을 어디로 잡는지(최솟값·최댓값 또는 1.5×IQR)는 차트마다 다르니 범례·설명에 적는다(이 사전의 설명 — 이 체험은 1.5×IQR).",
    "다섯 숫자로 줄이면 묶음이 두 봉우리인지 같은 모양이 가려진다 — 점을 함께 보이거나 히스토그램으로 확인(이 사전의 체험).",
  ],
  confusables: [
    { slug: "histogram", diff: "히스토그램은 한 묶음의 분포 모양을 구간 막대로 자세히 보인다. 박스 플롯은 분포를 다섯 숫자로 줄여 여러 묶음을 나란히 비교한다." },
    { slug: "error-bars", diff: "오차 막대는 추정값이 얼마나 정확한지(불확실성)를 보인다. 박스 플롯의 수염은 데이터가 퍼진 범위(분포) — 모양은 비슷해도 뜻이 다르다." },
  ],
  prompts: {
    ko: "채널(웹·앱·매장)별 결제 시간 박스 플롯을 그려 줘. 상자는 1~3사분위, 굵은 선은 중앙값, 수염은 1.5×IQR 안 가장 먼 값, 그 밖은 빈 점. '점 모두 보기'를 켜면 원래 값들을 겹쳐 보이고, 상자마다 다섯 숫자를 이름으로.",
    en: "Draw a box plot of checkout time by channel (web, app, store): box = Q1–Q3, thick line = median, whiskers = farthest values within 1.5×IQR, hollow dots beyond. Add a 'show all points' toggle overlaying raw values, and give each box its five-number summary as a name.",
    wrong: [
      { text: "채널별 평균 결제 시간 막대로", slug: "bar-chart", why: "평균 하나만 남아 퍼짐과 튀는 값이 사라진다. 분포를 비교하려면 '박스 플롯'." },
    ],
  },
  anatomy: {
    markup: ["묶음마다 상자(<rect>)·중앙값 선·수염(<line>)·튀는 값(<circle>)(이 사전의 체험)."],
    aria: ["상자 하나를 한 표시로 묶어 '웹: 중앙값 235초, 가운데 절반 207.5~263.8초, 수염 180~300초, 튀는 값 520초' 이름(role=img)(이 사전의 체험)."],
    keyboard: ["이 사전의 체험: 상자 묶음에 Tab 한 번, ←/→로 다음 묶음."],
  },
  sources: [
    { title: "Data Viz Catalogue — Box & Whisker Plot", url: "https://datavizcatalogue.com/methods/box_plot.html" },
    { title: "FT Visual Vocabulary", url: "https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary" },
    { title: "Morningstar Design System — Box Plot", url: "https://design.morningstar.com/systems/data-visualization/common-charts/box-plot" },
  ],
};

export default term;
